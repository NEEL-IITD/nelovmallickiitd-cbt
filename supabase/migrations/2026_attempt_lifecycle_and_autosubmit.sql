-- ==============================================================================
-- Migration: Attempt Lifecycle, Continuous Autosave, Stale-Attempt Finalizer,
-- Auto-Submit RLS & Full Leaderboard Support (completed + submitted)
-- Safe & Idempotent (Preserves all existing student attempts and scores).
-- ==============================================================================

-- 1. Additive lifecycle columns on public.test_attempts
ALTER TABLE public.test_attempts
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'submitted',
  ADD COLUMN IF NOT EXISTS submission_reason TEXT,
  ADD COLUMN IF NOT EXISTS started_at TIMESTAMPTZ DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS last_saved_at TIMESTAMPTZ DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS student_name TEXT;

-- Update status constraint to support both legacy 'completed' and 'submitted' plus 'in_progress'
ALTER TABLE public.test_attempts
  DROP CONSTRAINT IF EXISTS chk_test_attempts_status;
ALTER TABLE public.test_attempts
  ADD CONSTRAINT chk_test_attempts_status
  CHECK (status IN ('in_progress', 'completed', 'submitted'));

ALTER TABLE public.test_attempts
  DROP CONSTRAINT IF EXISTS chk_test_attempts_submission_reason;
ALTER TABLE public.test_attempts
  ADD CONSTRAINT chk_test_attempts_submission_reason
  CHECK (submission_reason IS NULL OR submission_reason IN ('manual', 'timer_expired', 'tab_closed', 'abandoned_sync'));

-- Safe backfill of lifecycle timestamps & student names for existing rows
UPDATE public.test_attempts a
SET
  started_at = COALESCE(a.started_at, a.created_at, a.submitted_at, NOW()),
  last_saved_at = COALESCE(a.last_saved_at, a.updated_at, a.submitted_at, NOW()),
  submission_reason = COALESCE(
    a.submission_reason,
    CASE WHEN COALESCE(a.status, 'completed') IN ('completed', 'submitted') THEN 'manual' ELSE NULL END
  )
WHERE a.started_at IS NULL
   OR a.last_saved_at IS NULL
   OR (COALESCE(a.status, 'completed') IN ('completed', 'submitted') AND a.submission_reason IS NULL);

UPDATE public.test_attempts a
SET student_name = COALESCE(
  NULLIF(TRIM(a.student_name), ''),
  NULLIF(TRIM(p.full_name), ''),
  NULLIF(split_part(COALESCE(p.email, u.email, ''), '@', 1), ''),
  'JEE Aspirant'
)
FROM public.profiles p
FULL OUTER JOIN auth.users u ON u.id = p.id
WHERE a.user_id = COALESCE(p.id, u.id)
  AND COALESCE(TRIM(a.student_name), '') = '';

-- Clean up any duplicate 'in_progress' drafts per (user_id, test_id) before adding partial unique index
WITH ranked_in_progress AS (
  SELECT
    id,
    ROW_NUMBER() OVER (
      PARTITION BY user_id, test_id
      ORDER BY COALESCE(last_saved_at, updated_at, created_at, NOW()) DESC, id DESC
    ) AS rn
  FROM public.test_attempts
  WHERE status = 'in_progress'
)
DELETE FROM public.test_attempts
WHERE id IN (SELECT id FROM ranked_in_progress WHERE rn > 1);

CREATE UNIQUE INDEX IF NOT EXISTS idx_test_attempts_one_in_progress
  ON public.test_attempts(user_id, test_id)
  WHERE status = 'in_progress';

DROP INDEX IF EXISTS public.idx_test_attempts_status_submitted;
CREATE INDEX IF NOT EXISTS idx_test_attempts_status_submitted
  ON public.test_attempts(status, submitted_at DESC)
  WHERE status IN ('completed', 'submitted');

CREATE INDEX IF NOT EXISTS idx_test_attempts_in_progress_expiry
  ON public.test_attempts(status, expires_at, last_saved_at)
  WHERE status = 'in_progress';

-- 2. Harden RLS Policies for One-Way Attempt Finalization (students cannot tamper after submission)
ALTER TABLE public.test_attempts ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.test_attempts FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.test_attempts TO authenticated;
GRANT ALL ON TABLE public.test_attempts TO service_role;

DROP POLICY IF EXISTS "test_attempts_select_policy" ON public.test_attempts;
DROP POLICY IF EXISTS "test_attempts_select_own_or_admin" ON public.test_attempts;
CREATE POLICY "test_attempts_select_policy"
  ON public.test_attempts FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id OR (SELECT public.is_admin()));

DROP POLICY IF EXISTS "test_attempts_insert_policy" ON public.test_attempts;
CREATE POLICY "test_attempts_insert_policy"
  ON public.test_attempts FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "test_attempts_update_policy" ON public.test_attempts;
CREATE POLICY "test_attempts_update_policy"
  ON public.test_attempts FOR UPDATE
  TO authenticated
  USING (
    ((SELECT auth.uid()) = user_id AND COALESCE(status, 'completed') = 'in_progress')
    OR (SELECT public.is_admin())
  )
  WITH CHECK (
    (SELECT auth.uid()) = user_id
    OR (SELECT public.is_admin())
  );

DROP POLICY IF EXISTS "test_attempts_delete_in_progress" ON public.test_attempts;
CREATE POLICY "test_attempts_delete_in_progress"
  ON public.test_attempts FOR DELETE
  TO authenticated
  USING ((SELECT auth.uid()) = user_id AND status = 'in_progress');

-- 3. Guard against accidental simultaneous double-submit (manual click + timeout/unload race)
CREATE OR REPLACE FUNCTION public.prevent_accidental_double_submit()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF COALESCE(NEW.status, 'completed') IN ('completed', 'submitted') THEN
    IF EXISTS (
      SELECT 1
      FROM public.test_attempts existing
      WHERE existing.user_id = NEW.user_id
        AND LOWER(TRIM(existing.test_id)) = LOWER(TRIM(NEW.test_id))
        AND COALESCE(existing.status, 'completed') IN ('completed', 'submitted')
        AND existing.id <> NEW.id
        AND existing.obtained_marks = NEW.obtained_marks
        AND existing.submitted_at >= NOW() - INTERVAL '10 seconds'
    ) THEN
      RETURN NULL;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_prevent_accidental_double_submit ON public.test_attempts;
CREATE TRIGGER trg_prevent_accidental_double_submit
  BEFORE INSERT ON public.test_attempts
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_accidental_double_submit();

-- 4. Server-Side Stale-Attempt Finalizer RPC (closes expired or abandoned attempts even on hard crash/offline)
CREATE OR REPLACE FUNCTION public.finalize_stale_attempts(p_test_id TEXT DEFAULT NULL)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_canonical_id TEXT := NULL;
  v_alias_id TEXT := NULL;
  v_finalized_count INTEGER := 0;
BEGIN
  IF p_test_id IS NOT NULL AND TRIM(p_test_id) <> '' THEN
    v_canonical_id := LOWER(TRIM(p_test_id));
    IF v_canonical_id ~ '^(jee-mains-)?ptm[-_ ]?0*([0-9]+)' THEN
      v_canonical_id := 'jee-mains-ptm-' || LPAD(SUBSTRING(v_canonical_id FROM '[0-9]+'), 2, '0');
    ELSIF v_canonical_id ~ '^(jee-advanced-)?pta[-_ ]?0*([0-9]+)' THEN
      v_canonical_id := 'jee-advanced-pta-' || LPAD(SUBSTRING(v_canonical_id FROM '[0-9]+'), 2, '0');
    END IF;
    v_alias_id := REPLACE(REPLACE(v_canonical_id, 'jee-mains-', ''), 'jee-advanced-', '');
  END IF;

  WITH stale_rows AS (
    SELECT a.id
    FROM public.test_attempts a
    WHERE a.status = 'in_progress'
      AND (
        p_test_id IS NULL
        OR TRIM(p_test_id) = ''
        OR LOWER(TRIM(a.test_id)) = v_canonical_id
        OR LOWER(TRIM(a.test_id)) = v_alias_id
        OR LOWER(TRIM(a.test_id)) = LOWER(TRIM(p_test_id))
      )
      AND (
        (a.expires_at IS NOT NULL AND a.expires_at <= NOW())
        OR COALESCE(a.last_saved_at, a.updated_at, a.started_at, a.created_at, NOW()) < NOW() - INTERVAL '3 minutes'
      )
      AND NOT EXISTS (
        SELECT 1
        FROM public.test_attempts done_row
        WHERE done_row.user_id = a.user_id
          AND LOWER(TRIM(done_row.test_id)) = LOWER(TRIM(a.test_id))
          AND COALESCE(done_row.status, 'completed') IN ('completed', 'submitted')
      )
  ),
  updated AS (
    UPDATE public.test_attempts a
    SET
      status = 'submitted',
      submission_reason = COALESCE(
        a.submission_reason,
        CASE
          WHEN a.expires_at IS NOT NULL AND a.expires_at <= NOW() THEN 'timer_expired'
          ELSE 'abandoned_sync'
        END
      ),
      submitted_at = COALESCE(
        a.submitted_at,
        LEAST(NOW(), COALESCE(a.expires_at, COALESCE(a.last_saved_at, a.updated_at, NOW())))
      ),
      time_taken_seconds = COALESCE(
        NULLIF(a.time_taken_seconds, 0),
        GREATEST(1, FLOOR(EXTRACT(EPOCH FROM (COALESCE(a.last_saved_at, NOW()) - COALESCE(a.started_at, NOW())))::NUMERIC)::INTEGER),
        0
      ),
      obtained_marks = COALESCE(a.obtained_marks, 0),
      total_marks = COALESCE(NULLIF(a.total_marks, 0), 300),
      percentage = COALESCE(a.percentage, 0),
      accuracy = COALESCE(a.accuracy, 0),
      updated_at = NOW()
    FROM stale_rows s
    WHERE a.id = s.id
    RETURNING a.id
  )
  SELECT COUNT(*)::INTEGER INTO v_finalized_count FROM updated;

  RETURN jsonb_build_object(
    'finalized_count', COALESCE(v_finalized_count, 0),
    'checked_at', NOW()
  );
END;
$$;

REVOKE ALL ON FUNCTION public.finalize_stale_attempts(TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.finalize_stale_attempts(TEXT) TO authenticated, service_role;

-- 5. Update Leaderboard RPC: support both 'completed' & 'submitted', return top_5 AND all_entries (all students including 0 marks, excluding admin)
CREATE OR REPLACE FUNCTION public.get_test_leaderboard(p_test_id TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_cfg RECORD;
  v_has_cfg BOOLEAN := FALSE;
  v_is_admin BOOLEAN := FALSE;
  v_total_participants INTEGER := 0;
  v_avg_marks NUMERIC := 0;
  v_high_marks NUMERIC := 0;
  v_top_5 JSONB := '[]'::jsonb;
  v_all_entries JSONB := '[]'::jsonb;
  v_topper JSONB := NULL;
  v_my_standing JSONB := NULL;
  v_my_attempt_submitted BOOLEAN := FALSE;
  v_current_uid UUID;
  v_canonical_id TEXT;
  v_alias_id TEXT;
BEGIN
  v_current_uid := auth.uid();
  v_is_admin := public.is_admin();

  v_canonical_id := LOWER(TRIM(p_test_id));
  IF v_canonical_id ~ '^(jee-mains-)?ptm[-_ ]?0*([0-9]+)' THEN
    v_canonical_id := 'jee-mains-ptm-' || LPAD(SUBSTRING(v_canonical_id FROM '[0-9]+'), 2, '0');
  ELSIF v_canonical_id ~ '^(jee-advanced-)?pta[-_ ]?0*([0-9]+)' THEN
    v_canonical_id := 'jee-advanced-pta-' || LPAD(SUBSTRING(v_canonical_id FROM '[0-9]+'), 2, '0');
  END IF;
  v_alias_id := REPLACE(REPLACE(v_canonical_id, 'jee-mains-', ''), 'jee-advanced-', '');

  SELECT test_id, is_scheduled_window, starts_at, ends_at, lock_leaderboard_until_end
  INTO v_cfg
  FROM public.test_configs
  WHERE test_id = v_canonical_id OR test_id = p_test_id
  LIMIT 1;
  v_has_cfg := (v_cfg.test_id IS NOT NULL);

  IF v_current_uid IS NOT NULL AND NOT v_is_admin THEN
    SELECT EXISTS (
      SELECT 1 FROM public.test_attempts
      WHERE (test_id = v_canonical_id OR test_id = v_alias_id OR test_id = p_test_id)
        AND user_id = v_current_uid
        AND COALESCE(status, 'completed') IN ('completed', 'submitted')
    ) INTO v_my_attempt_submitted;
  END IF;

  IF v_has_cfg
     AND v_cfg.is_scheduled_window = TRUE
     AND v_cfg.lock_leaderboard_until_end = TRUE
     AND v_cfg.ends_at IS NOT NULL
     AND NOW() < v_cfg.ends_at
     AND NOT v_is_admin THEN

    SELECT COUNT(DISTINCT a.user_id)
    INTO v_total_participants
    FROM public.test_attempts a
    LEFT JOIN public.profiles p ON p.id = a.user_id
    LEFT JOIN auth.users u ON u.id = a.user_id
    WHERE (a.test_id = v_canonical_id OR a.test_id = v_alias_id OR a.test_id = p_test_id)
      AND COALESCE(a.status, 'completed') IN ('completed', 'submitted')
      AND (p.role IS NULL OR p.role <> 'admin')
      AND (COALESCE(p.email, u.email) IS NULL OR LOWER(COALESCE(p.email, u.email)) NOT IN ('mallicknelov@gmail.com', 'nelovmallick@gmail.com', 'nelovmallick@iitd.ac.in'));

    RETURN jsonb_build_object(
      'locked', TRUE,
      'unlocks_at', v_cfg.ends_at,
      'total_participants', COALESCE(v_total_participants, 0),
      'my_attempt_submitted', v_my_attempt_submitted,
      'top_5', '[]'::jsonb,
      'entries', '[]'::jsonb,
      'all_entries', '[]'::jsonb,
      'my_standing', NULL,
      'topper', NULL
    );
  END IF;

  WITH best_attempts AS (
    SELECT DISTINCT ON (a.user_id)
      a.id,
      a.user_id,
      COALESCE(a.obtained_marks, 0) AS obtained_marks,
      COALESCE(NULLIF(a.total_marks, 0), 300) AS total_marks,
      COALESCE(a.percentage, 0) AS percentage,
      COALESCE(a.accuracy, 0) AS accuracy,
      COALESCE(a.time_taken_seconds, 0) AS time_taken_seconds,
      a.submitted_at,
      a.attempted_in_live_window,
      COALESCE(a.submission_reason, 'manual') AS submission_reason,
      COALESCE(
        NULLIF(TRIM(p.full_name), ''),
        NULLIF(TRIM(a.student_name), ''),
        NULLIF(split_part(COALESCE(p.email, u.email, ''), '@', 1), ''),
        'JEE Aspirant'
      ) AS display_name,
      (v_current_uid IS NOT NULL AND NOT v_is_admin AND a.user_id = v_current_uid) AS is_current_user
    FROM public.test_attempts a
    LEFT JOIN public.profiles p ON p.id = a.user_id
    LEFT JOIN auth.users u ON u.id = a.user_id
    WHERE (a.test_id = v_canonical_id OR a.test_id = v_alias_id OR a.test_id = p_test_id)
      AND COALESCE(a.status, 'completed') IN ('completed', 'submitted')
      AND (p.role IS NULL OR p.role <> 'admin')
      AND (COALESCE(p.email, u.email) IS NULL OR LOWER(COALESCE(p.email, u.email)) NOT IN ('mallicknelov@gmail.com', 'nelovmallick@gmail.com', 'nelovmallick@iitd.ac.in'))
    ORDER BY a.user_id, COALESCE(a.obtained_marks, 0) DESC, COALESCE(a.accuracy, 0) DESC, COALESCE(a.time_taken_seconds, 0) ASC, a.submitted_at ASC
  ),
  ranked AS (
    SELECT b.*,
      COUNT(*) OVER () AS total_students,
      RANK() OVER (ORDER BY b.obtained_marks DESC, b.accuracy DESC, b.time_taken_seconds ASC, b.submitted_at ASC) AS computed_rank,
      ROUND((COUNT(*) OVER (ORDER BY b.obtained_marks ASC RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)::NUMERIC / NULLIF(COUNT(*) OVER (), 0)::NUMERIC) * 100, 2) AS computed_percentile
    FROM best_attempts b
  )
  SELECT
    COALESCE(MAX(total_students), 0),
    ROUND(COALESCE(AVG(obtained_marks), 0), 1),
    COALESCE(MAX(obtained_marks), 0),
    COALESCE((
      SELECT jsonb_agg(
        jsonb_build_object(
          'rank', r5.computed_rank,
          'display_name', r5.display_name,
          'marks', r5.obtained_marks,
          'obtained_marks', r5.obtained_marks,
          'max_marks', r5.total_marks,
          'total_marks', r5.total_marks,
          'percentage', ROUND(r5.percentage, 2),
          'accuracy', ROUND(r5.accuracy, 1),
          'percentile', r5.computed_percentile,
          'time_taken_seconds', r5.time_taken_seconds,
          'submitted_at', r5.submitted_at,
          'attempted_in_live_window', r5.attempted_in_live_window,
          'submission_reason', r5.submission_reason,
          'is_current_user', r5.is_current_user
        ) ORDER BY r5.computed_rank ASC, r5.time_taken_seconds ASC
      )
      FROM (SELECT * FROM ranked ORDER BY computed_rank ASC, time_taken_seconds ASC LIMIT 5) r5
    ), '[]'::jsonb),
    COALESCE((
      SELECT jsonb_agg(
        jsonb_build_object(
          'rank', ra.computed_rank,
          'display_name', ra.display_name,
          'marks', ra.obtained_marks,
          'obtained_marks', ra.obtained_marks,
          'max_marks', ra.total_marks,
          'total_marks', ra.total_marks,
          'percentage', ROUND(ra.percentage, 2),
          'accuracy', ROUND(ra.accuracy, 1),
          'percentile', ra.computed_percentile,
          'time_taken_seconds', ra.time_taken_seconds,
          'submitted_at', ra.submitted_at,
          'attempted_in_live_window', ra.attempted_in_live_window,
          'submission_reason', ra.submission_reason,
          'is_current_user', ra.is_current_user
        ) ORDER BY ra.computed_rank ASC, ra.time_taken_seconds ASC
      )
      FROM (SELECT * FROM ranked ORDER BY computed_rank ASC, time_taken_seconds ASC LIMIT 500) ra
    ), '[]'::jsonb),
    (
      SELECT jsonb_build_object(
        'rank', rm.computed_rank,
        'display_name', rm.display_name,
        'marks', rm.obtained_marks,
        'obtained_marks', rm.obtained_marks,
        'max_marks', rm.total_marks,
        'total_marks', rm.total_marks,
        'percentage', ROUND(rm.percentage, 2),
        'accuracy', ROUND(rm.accuracy, 1),
        'percentile', rm.computed_percentile,
        'time_taken_seconds', rm.time_taken_seconds,
        'submitted_at', rm.submitted_at,
        'submission_reason', rm.submission_reason,
        'is_current_user', TRUE
      )
      FROM ranked rm
      WHERE v_current_uid IS NOT NULL AND NOT v_is_admin AND rm.user_id = v_current_uid
      LIMIT 1
    )
  INTO v_total_participants, v_avg_marks, v_high_marks, v_top_5, v_all_entries, v_my_standing
  FROM ranked;

  IF jsonb_array_length(v_top_5) > 0 THEN
    v_topper := v_top_5->0;
  END IF;

  RETURN jsonb_build_object(
    'locked', FALSE,
    'unlocks_at', COALESCE(v_cfg.ends_at, NULL),
    'total_participants', v_total_participants,
    'avg_marks', v_avg_marks,
    'highest_marks', v_high_marks,
    'my_attempt_submitted', v_my_attempt_submitted,
    'top_5', v_top_5,
    'entries', v_all_entries,
    'all_entries', v_all_entries,
    'my_standing', v_my_standing,
    'topper', v_topper
  );
END;
$$;

-- 6. Update Summary & Overall Leaderboards to include both 'completed' & 'submitted'
CREATE OR REPLACE FUNCTION public.get_test_toppers_summary()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $toppers_summary$
DECLARE
  v_is_admin BOOLEAN := FALSE;
  v_result JSONB := '[]'::jsonb;
BEGIN
  v_is_admin := public.is_admin();

  WITH test_summary AS (
    SELECT c.test_id, c.code, c.title, c.exam_type,
      c.is_scheduled_window, c.starts_at, c.ends_at, c.window_label,
      (c.is_scheduled_window = TRUE AND c.lock_leaderboard_until_end = TRUE AND c.ends_at IS NOT NULL AND NOW() < c.ends_at AND NOT v_is_admin) AS is_locked
    FROM public.test_configs c
  ),
  best_attempts AS (
    SELECT DISTINCT ON (a.test_id, a.user_id)
      a.test_id, a.user_id, a.obtained_marks, a.total_marks, a.accuracy,
      COALESCE(a.time_taken_seconds, 0) AS time_taken_seconds, a.submitted_at,
      COALESCE(NULLIF(TRIM(p.full_name), ''), NULLIF(TRIM(a.student_name), ''), NULLIF(split_part(COALESCE(p.email, u.email, ''), '@', 1), ''), 'JEE Aspirant') AS display_name
    FROM public.test_attempts a
    LEFT JOIN public.profiles p ON p.id = a.user_id
    LEFT JOIN auth.users u ON u.id = a.user_id
    WHERE COALESCE(a.status, 'completed') IN ('completed', 'submitted')
      AND (p.role IS NULL OR p.role <> 'admin')
      AND (COALESCE(p.email, u.email) IS NULL OR LOWER(COALESCE(p.email, u.email)) NOT IN ('mallicknelov@gmail.com', 'nelovmallick@gmail.com', 'nelovmallick@iitd.ac.in'))
    ORDER BY a.test_id, a.user_id, a.obtained_marks DESC, a.accuracy DESC, a.time_taken_seconds ASC, a.submitted_at ASC
  ),
  ranked AS (
    SELECT ba.*,
      COUNT(*) OVER (PARTITION BY ba.test_id) AS total_participants,
      RANK() OVER (PARTITION BY ba.test_id ORDER BY ba.obtained_marks DESC, ba.accuracy DESC, ba.time_taken_seconds ASC, ba.submitted_at ASC) AS computed_rank,
      ROUND((COUNT(*) OVER (PARTITION BY ba.test_id ORDER BY ba.obtained_marks ASC RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)::NUMERIC / NULLIF(COUNT(*) OVER (PARTITION BY ba.test_id), 0)::NUMERIC) * 100, 2) AS computed_percentile
    FROM best_attempts ba
  ),
  toppers AS (
    SELECT * FROM ranked WHERE computed_rank = 1
  )
  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'test_id', ts.test_id, 'code', ts.code, 'title', ts.title, 'exam_type', ts.exam_type,
        'is_scheduled_window', ts.is_scheduled_window, 'starts_at', ts.starts_at, 'ends_at', ts.ends_at,
        'window_label', ts.window_label, 'is_locked', ts.is_locked,
        'total_participants', COALESCE(top.total_participants, 0),
        'topper_name', CASE WHEN ts.is_locked THEN NULL ELSE top.display_name END,
        'topper_marks', CASE WHEN ts.is_locked THEN NULL ELSE top.obtained_marks END,
        'max_marks', CASE WHEN ts.is_locked THEN NULL ELSE top.total_marks END,
        'topper_percentile', CASE WHEN ts.is_locked THEN NULL ELSE top.computed_percentile END
      ) ORDER BY ts.test_id ASC
    ), '[]'::jsonb
  ) INTO v_result FROM test_summary ts LEFT JOIN toppers top ON top.test_id = ts.test_id;

  RETURN v_result;
END;
$toppers_summary$;

CREATE OR REPLACE FUNCTION public.get_overall_leaderboard()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $overall_leaderboard$
DECLARE
  v_current_uid UUID;
  v_is_admin BOOLEAN := FALSE;
  v_result JSONB := '[]'::jsonb;
BEGIN
  v_current_uid := auth.uid();
  v_is_admin := public.is_admin();

  WITH unlocked_tests AS (
    SELECT test_id FROM public.test_configs
    WHERE NOT (is_scheduled_window = TRUE AND lock_leaderboard_until_end = TRUE AND ends_at IS NOT NULL AND NOW() < ends_at AND NOT v_is_admin)
  ),
  best_attempts AS (
    SELECT DISTINCT ON (a.test_id, a.user_id)
      a.test_id, a.user_id, a.obtained_marks, a.total_marks, a.percentage, a.accuracy,
      COALESCE(NULLIF(TRIM(p.full_name), ''), NULLIF(TRIM(a.student_name), ''), NULLIF(split_part(COALESCE(p.email, u.email, ''), '@', 1), ''), 'JEE Aspirant') AS display_name,
      (v_current_uid IS NOT NULL AND NOT v_is_admin AND a.user_id = v_current_uid) AS is_current_user
    FROM public.test_attempts a
    LEFT JOIN public.profiles p ON p.id = a.user_id
    LEFT JOIN auth.users u ON u.id = a.user_id
    JOIN unlocked_tests ut ON (ut.test_id = a.test_id OR ut.test_id = REPLACE(REPLACE(a.test_id, 'jee-mains-', ''), 'jee-advanced-', ''))
    WHERE COALESCE(a.status, 'completed') IN ('completed', 'submitted')
      AND (p.role IS NULL OR p.role <> 'admin')
      AND (COALESCE(p.email, u.email) IS NULL OR LOWER(COALESCE(p.email, u.email)) NOT IN ('mallicknelov@gmail.com', 'nelovmallick@gmail.com', 'nelovmallick@iitd.ac.in'))
    ORDER BY a.test_id, a.user_id, a.obtained_marks DESC, a.accuracy DESC, a.time_taken_seconds ASC, a.submitted_at ASC
  ),
  per_test_percentiles AS (
    SELECT ba.*,
      ROUND((COUNT(*) OVER (PARTITION BY ba.test_id ORDER BY ba.obtained_marks ASC RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)::NUMERIC / NULLIF(COUNT(*) OVER (PARTITION BY ba.test_id), 0)::NUMERIC) * 100, 2) AS test_percentile
    FROM best_attempts ba
  ),
  student_aggregates AS (
    SELECT user_id, MAX(display_name) AS display_name, BOOL_OR(is_current_user) AS is_current_user,
      COUNT(DISTINCT test_id) AS tests_attempted,
      ROUND(AVG(test_percentile), 2) AS avg_percentile,
      ROUND(AVG(percentage), 2) AS avg_marks_percent,
      SUM(obtained_marks) AS total_marks_scored,
      SUM(total_marks) AS total_max_marks
    FROM per_test_percentiles GROUP BY user_id
  ),
  overall_ranked AS (
    SELECT sa.*, RANK() OVER (ORDER BY sa.avg_percentile DESC, sa.tests_attempted DESC, sa.total_marks_scored DESC) AS computed_rank
    FROM student_aggregates sa
  )
  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'rank', r.computed_rank, 'display_name', r.display_name, 'tests_attempted', r.tests_attempted,
        'avg_percentile', r.avg_percentile, 'avg_marks_percent', r.avg_marks_percent,
        'total_marks_scored', r.total_marks_scored, 'total_max_marks', r.total_max_marks,
        'is_current_user', r.is_current_user
      ) ORDER BY r.computed_rank ASC
    ), '[]'::jsonb
  ) INTO v_result FROM overall_ranked r;

  RETURN v_result;
END;
$overall_leaderboard$;

-- 7. Update Admin Submission Stats RPC to include both 'completed' & 'submitted'
CREATE OR REPLACE FUNCTION public.get_admin_submission_stats()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_result JSONB := NULL;
BEGIN
  IF NOT COALESCE(public.is_admin(), FALSE) THEN
    RAISE EXCEPTION 'Forbidden: Admin privileges required' USING ERRCODE = '42501';
  END IF;

  WITH classified AS (
    SELECT
      a.id,
      a.user_id,
      CASE
        WHEN LOWER(TRIM(COALESCE(a.test_id, ''))) ~ '^(jee-mains-)?ptm[-_ ]*0*[0-9]+$' THEN
          'jee-mains-ptm-' || LPAD((SUBSTRING(LOWER(TRIM(a.test_id)) FROM '([0-9]+)$'))::INTEGER::TEXT, 2, '0')
        WHEN LOWER(TRIM(COALESCE(a.test_id, ''))) ~ '^(jee-advanced-)?pta[-_ ]*0*[0-9]+$' THEN
          'jee-advanced-pta-' || LPAD((SUBSTRING(LOWER(TRIM(a.test_id)) FROM '([0-9]+)$'))::INTEGER::TEXT, 2, '0')
        ELSE LOWER(TRIM(COALESCE(a.test_id, 'unknown')))
      END AS canon_test_id,
      CASE
        WHEN LOWER(TRIM(COALESCE(a.test_id, ''))) ~ '^(jee-mains-)?ptm[-_ ]*0*[0-9]+$' THEN
          'PTM ' || LPAD((SUBSTRING(LOWER(TRIM(a.test_id)) FROM '([0-9]+)$'))::INTEGER::TEXT, 2, '0')
        WHEN LOWER(TRIM(COALESCE(a.test_id, ''))) ~ '^(jee-advanced-)?pta[-_ ]*0*[0-9]+$' THEN
          'PTA ' || LPAD((SUBSTRING(LOWER(TRIM(a.test_id)) FROM '([0-9]+)$'))::INTEGER::TEXT, 2, '0')
        ELSE COALESCE(NULLIF(TRIM(a.code), ''), a.test_id, 'Exercise')
      END AS canon_code,
      CASE
        WHEN COALESCE(a.test_type, '') = 'chapter_exercise'
          OR LOWER(COALESCE(a.test_id, '')) LIKE 'chapter%'
          OR LOWER(COALESCE(a.test_id, '')) LIKE '%exercise%'
          OR LOWER(COALESCE(a.test_id, '')) ~ '^(physics|chemistry|mathematics|maths)[-_]'
        THEN 'chapter_exercise'
        ELSE 'mock'
      END AS norm_test_type,
      (COALESCE(a.status, 'completed') IN ('completed', 'submitted') AND a.submitted_at IS NOT NULL) AS is_completed,
      (COALESCE(a.status, 'completed') = 'in_progress') AS is_in_progress,
      (
        COALESCE(p.role, '') = 'admin'
        OR LOWER(COALESCE(p.email, u.email, '')) = 'mallicknelov@gmail.com'
      ) AS is_admin_row,
      a.submitted_at
    FROM public.test_attempts a
    LEFT JOIN public.profiles p ON p.id = a.user_id
    LEFT JOIN auth.users u ON u.id = a.user_id
  ),
  overall_counts AS (
    SELECT
      COUNT(DISTINCT (COALESCE(user_id::TEXT, '') || '::' || canon_test_id)) FILTER (WHERE is_completed AND NOT is_admin_row)::INTEGER AS unique_submissions_total,
      COUNT(DISTINCT user_id) FILTER (WHERE is_completed AND NOT is_admin_row)::INTEGER AS unique_students_total,
      COUNT(*) FILTER (WHERE is_completed AND NOT is_admin_row)::INTEGER AS completed_total,
      COUNT(*) FILTER (WHERE is_completed)::INTEGER AS completed_including_admin,
      COUNT(*) FILTER (WHERE is_completed AND is_admin_row)::INTEGER AS admin_preview_count,
      COUNT(*) FILTER (WHERE is_in_progress)::INTEGER AS in_progress_count,
      COUNT(DISTINCT (COALESCE(user_id::TEXT, '') || '::' || canon_test_id)) FILTER (WHERE is_completed AND NOT is_admin_row AND norm_test_type = 'mock')::INTEGER AS mock_unique_submissions,
      COUNT(DISTINCT (COALESCE(user_id::TEXT, '') || '::' || canon_test_id)) FILTER (WHERE is_completed AND NOT is_admin_row AND norm_test_type = 'chapter_exercise')::INTEGER AS chapter_unique_submissions,
      COUNT(*) FILTER (WHERE is_completed AND NOT is_admin_row AND norm_test_type = 'mock')::INTEGER AS mock_completed_count,
      COUNT(*) FILTER (WHERE is_completed AND NOT is_admin_row AND norm_test_type = 'chapter_exercise')::INTEGER AS chapter_completed_count
    FROM classified
  ),
  grouped AS (
    SELECT
      canon_test_id AS test_id,
      MAX(canon_code) AS code,
      MAX(norm_test_type) AS test_type,
      COUNT(DISTINCT user_id) FILTER (WHERE is_completed AND NOT is_admin_row)::INTEGER AS unique_students,
      COUNT(*) FILTER (WHERE is_completed AND NOT is_admin_row)::INTEGER AS completed_count,
      COUNT(*) FILTER (WHERE is_in_progress)::INTEGER AS in_progress_count,
      COUNT(*) FILTER (WHERE is_completed AND is_admin_row)::INTEGER AS admin_preview_count,
      MAX(submitted_at) FILTER (WHERE is_completed AND NOT is_admin_row) AS last_submitted_at
    FROM classified
    GROUP BY canon_test_id
  ),
  grouped_json AS (
    SELECT COALESCE(
      jsonb_agg(
        jsonb_build_object(
          'test_id', g.test_id,
          'code', g.code,
          'test_type', g.test_type,
          'unique_students', g.unique_students,
          'completed_count', g.completed_count,
          'in_progress_count', g.in_progress_count,
          'admin_preview_count', g.admin_preview_count,
          'last_submitted_at', g.last_submitted_at
        )
        ORDER BY g.unique_students DESC, g.test_id ASC
      ),
      '[]'::jsonb
    ) AS by_test
    FROM grouped g
  )
  SELECT jsonb_build_object(
    'unique_submissions_total', COALESCE(o.unique_submissions_total, 0),
    'unique_students_total', COALESCE(o.unique_students_total, 0),
    'completed_total', COALESCE(o.completed_total, 0),
    'completed_including_admin', COALESCE(o.completed_including_admin, 0),
    'admin_preview_count', COALESCE(o.admin_preview_count, 0),
    'in_progress_count', COALESCE(o.in_progress_count, 0),
    'mock_unique_submissions', COALESCE(o.mock_unique_submissions, 0),
    'chapter_unique_submissions', COALESCE(o.chapter_unique_submissions, 0),
    'mock_completed_count', COALESCE(o.mock_completed_count, 0),
    'chapter_completed_count', COALESCE(o.chapter_completed_count, 0),
    'by_test', COALESCE(gj.by_test, '[]'::jsonb)
  )
  INTO v_result
  FROM overall_counts o
  CROSS JOIN grouped_json gj;

  RETURN COALESCE(v_result, '{}'::jsonb);
END;
$$;

-- 8. Update Question-Level Crowd Benchmarks RPC to include 'submitted' + 'completed'
CREATE OR REPLACE FUNCTION public.get_test_question_benchmarks(
  p_test_id text,
  p_answer_key jsonb DEFAULT '{}'::jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  v_canonical_id text;
  v_alias_id text;
  v_compact_id text;
  v_total_students integer := 0;
  v_has_overrides boolean := false;
  v_overrides_map jsonb := '{}'::jsonb;
  v_q_key text;
  v_meta jsonb;
  v_ov jsonb;
  v_q_type text;
  v_primary_ans text;
  v_accepted jsonb;
  v_is_bonus boolean;
  v_bonus_mode text;
  v_resp_val jsonb;
  v_resp_text text;
  v_is_attempted boolean;
  v_is_correct boolean;
  v_time_val numeric;
  v_num_student numeric;
  v_num_target numeric;
  v_range_lo numeric;
  v_range_hi numeric;
  v_range_match text[];
  v_target_text text;
  v_valid_arr text[];
  v_student_arr text[];
  v_target_set text[];
  v_attempted_cnt integer;
  v_correct_cnt integer;
  v_time_sum numeric;
  v_time_cnt integer;
  v_corr_time_sum numeric;
  v_corr_time_cnt integer;
  v_questions_out jsonb := '{}'::jsonb;
  v_attempts jsonb[];
  v_attempt_obj jsonb;
  v_all_q_keys text[];
BEGIN
  v_canonical_id := pg_catalog.lower(pg_catalog.btrim(COALESCE(p_test_id, '')));
  IF v_canonical_id = '' THEN
    RETURN pg_catalog.jsonb_build_object('total_students', 0, 'questions', '{}'::jsonb);
  END IF;

  IF v_canonical_id ~ '^(jee-mains-)?ptm[-_ ]?0*([0-9]+)$' THEN
    v_canonical_id := 'jee-mains-ptm-' || pg_catalog.lpad(pg_catalog.substring(v_canonical_id, '[0-9]+$'), 2, '0');
  ELSIF v_canonical_id ~ '^(jee-advanced-)?pta[-_ ]?0*([0-9]+)$' THEN
    v_canonical_id := 'jee-advanced-pta-' || pg_catalog.lpad(pg_catalog.substring(v_canonical_id, '[0-9]+$'), 2, '0');
  END IF;
  v_alias_id := pg_catalog.replace(pg_catalog.replace(v_canonical_id, 'jee-mains-', ''), 'jee-advanced-', '');
  v_compact_id := pg_catalog.regexp_replace(v_canonical_id, '[^a-z0-9]', '', 'g');

  v_has_overrides := (pg_catalog.to_regclass('public.question_overrides') IS NOT NULL);
  IF v_has_overrides THEN
    BEGIN
      EXECUTE $sql$
        SELECT COALESCE(
          pg_catalog.jsonb_object_agg(
            pg_catalog.btrim(question_id),
            pg_catalog.jsonb_build_object(
              'correct_answer', correct_answer,
              'accepted_answers', accepted_answers,
              'is_bonus', is_bonus,
              'bonus_mode', bonus_mode
            )
          ),
          '{}'::jsonb
        )
        FROM public.question_overrides
        WHERE test_id = $1
      $sql$
      INTO v_overrides_map
      USING v_canonical_id;
    EXCEPTION WHEN OTHERS THEN
      v_overrides_map := '{}'::jsonb;
    END;
  END IF;

  SELECT pg_catalog.array_agg(
    pg_catalog.jsonb_build_object(
      'responses', sub.responses,
      'timings', sub.timings
    )
  )
  INTO v_attempts
  FROM (
    SELECT DISTINCT ON (a.user_id)
      CASE
        WHEN pg_catalog.jsonb_typeof(a.responses) = 'object' THEN a.responses
        ELSE '{}'::jsonb
      END AS responses,
      CASE
        WHEN pg_catalog.jsonb_typeof(a.question_timings) = 'object' AND a.question_timings <> '{}'::jsonb THEN a.question_timings
        WHEN pg_catalog.jsonb_typeof(a.time_per_question) = 'object' THEN a.time_per_question
        ELSE '{}'::jsonb
      END AS timings
    FROM public.test_attempts a
    LEFT JOIN public.profiles p ON p.id = a.user_id
    LEFT JOIN auth.users u ON u.id = a.user_id
    WHERE COALESCE(a.status, 'completed') IN ('completed', 'submitted')
      AND a.submitted_at IS NOT NULL
      AND (p.role IS NULL OR p.role <> 'admin')
      AND (COALESCE(p.email, u.email) IS NULL OR pg_catalog.lower(COALESCE(p.email, u.email)) <> 'mallicknelov@gmail.com')
      AND (
        pg_catalog.lower(pg_catalog.btrim(a.test_id)) = v_canonical_id
        OR pg_catalog.lower(pg_catalog.btrim(a.test_id)) = v_alias_id
        OR pg_catalog.lower(pg_catalog.btrim(a.test_id)) = pg_catalog.lower(pg_catalog.btrim(COALESCE(p_test_id, '')))
        OR pg_catalog.regexp_replace(pg_catalog.lower(a.test_id), '[^a-z0-9]', '', 'g') = v_compact_id
        OR pg_catalog.regexp_replace(pg_catalog.lower(COALESCE(a.code, '')), '[^a-z0-9]', '', 'g') = pg_catalog.regexp_replace(v_alias_id, '[^a-z0-9]', '', 'g')
      )
    ORDER BY a.user_id, a.submitted_at DESC
  ) AS sub;

  v_total_students := COALESCE(pg_catalog.array_length(v_attempts, 1), 0);

  IF v_total_students = 0 THEN
    RETURN pg_catalog.jsonb_build_object('total_students', 0, 'questions', '{}'::jsonb);
  END IF;

  SELECT pg_catalog.array_agg(DISTINCT k ORDER BY k)
  INTO v_all_q_keys
  FROM (
    SELECT pg_catalog.jsonb_object_keys(COALESCE(p_answer_key, '{}'::jsonb)) AS k
    UNION
    SELECT pg_catalog.regexp_replace(rk, '^[qQ]', '') AS k
    FROM pg_catalog.unnest(v_attempts) AS att_row,
         pg_catalog.jsonb_object_keys(COALESCE(att_row -> 'responses', '{}'::jsonb)) AS rk
    UNION
    SELECT pg_catalog.regexp_replace(tk, '^[qQ]', '') AS k
    FROM pg_catalog.unnest(v_attempts) AS att_row,
         pg_catalog.jsonb_object_keys(COALESCE(att_row -> 'timings', '{}'::jsonb)) AS tk
  ) AS keys_sub
  WHERE k IS NOT NULL AND pg_catalog.btrim(k) <> '';

  IF v_all_q_keys IS NULL THEN
    RETURN pg_catalog.jsonb_build_object('total_students', v_total_students, 'questions', '{}'::jsonb);
  END IF;

  FOREACH v_q_key IN ARRAY v_all_q_keys
  LOOP
    v_meta := COALESCE(p_answer_key -> v_q_key, '{}'::jsonb);
    v_ov := COALESCE(v_overrides_map -> v_q_key, '{}'::jsonb);

    v_q_type := pg_catalog.lower(COALESCE(v_meta ->> 'type', 'single_correct'));
    v_is_bonus := COALESCE((v_ov ->> 'is_bonus')::boolean, (v_meta ->> 'isBonus')::boolean, false);
    v_bonus_mode := pg_catalog.lower(COALESCE(NULLIF(v_ov ->> 'bonus_mode', ''), NULLIF(v_meta ->> 'bonusMode', ''), 'attempted'));

    v_primary_ans := COALESCE(NULLIF(v_ov ->> 'correct_answer', ''), v_meta ->> 'answer', '');
    IF v_ov ? 'accepted_answers' AND pg_catalog.jsonb_typeof(v_ov -> 'accepted_answers') = 'array' THEN
      v_accepted := v_ov -> 'accepted_answers';
    ELSIF v_meta ? 'accepted' AND pg_catalog.jsonb_typeof(v_meta -> 'accepted') = 'array' THEN
      v_accepted := v_meta -> 'accepted';
    ELSE
      v_accepted := '[]'::jsonb;
    END IF;

    v_attempted_cnt := 0;
    v_correct_cnt := 0;
    v_time_sum := 0;
    v_time_cnt := 0;
    v_corr_time_sum := 0;
    v_corr_time_cnt := 0;

    FOREACH v_attempt_obj IN ARRAY v_attempts
    LOOP
      v_resp_val := COALESCE(
        (v_attempt_obj -> 'responses') -> v_q_key,
        (v_attempt_obj -> 'responses') -> ('q' || v_q_key),
        (v_attempt_obj -> 'responses') -> ('Q' || v_q_key)
      );

      v_is_attempted := false;
      v_resp_text := '';
      IF v_resp_val IS NOT NULL AND pg_catalog.jsonb_typeof(v_resp_val) <> 'null' THEN
        IF pg_catalog.jsonb_typeof(v_resp_val) = 'array' THEN
          v_is_attempted := pg_catalog.jsonb_array_length(v_resp_val) > 0;
        ELSE
          v_resp_text := pg_catalog.btrim(COALESCE(v_resp_val #>> '{}', ''));
          v_is_attempted := (v_resp_text <> '');
        END IF;
      END IF;

      v_time_val := NULL;
      BEGIN
        v_time_val := NULLIF(pg_catalog.btrim(COALESCE(
          (v_attempt_obj -> 'timings') ->> v_q_key,
          (v_attempt_obj -> 'timings') ->> ('q' || v_q_key),
          (v_attempt_obj -> 'timings') ->> ('Q' || v_q_key),
          ''
        )), '')::numeric;
      EXCEPTION WHEN OTHERS THEN
        v_time_val := NULL;
      END;

      IF v_time_val IS NOT NULL AND v_time_val > 0 THEN
        v_time_val := LEAST(v_time_val, 900.0);
        v_time_sum := v_time_sum + v_time_val;
        v_time_cnt := v_time_cnt + 1;
      END IF;

      IF v_is_attempted THEN
        v_attempted_cnt := v_attempted_cnt + 1;
      END IF;

      v_is_correct := false;
      IF v_is_bonus THEN
        IF v_bonus_mode = 'all' OR v_is_attempted THEN
          v_is_correct := true;
        END IF;
      ELSIF v_is_attempted AND (pg_catalog.btrim(v_primary_ans) <> '' OR pg_catalog.jsonb_array_length(v_accepted) > 0) THEN
        IF v_q_type IN ('numerical', 'integer') THEN
          BEGIN
            v_num_student := v_resp_text::numeric;
          EXCEPTION WHEN OTHERS THEN
            v_num_student := NULL;
          END;
          IF v_num_student IS NOT NULL THEN
            SELECT pg_catalog.array_agg(t) INTO v_valid_arr
            FROM (
              SELECT pg_catalog.btrim(v_primary_ans) AS t WHERE pg_catalog.btrim(v_primary_ans) <> ''
              UNION ALL
              SELECT pg_catalog.btrim(elem) AS t FROM pg_catalog.jsonb_array_elements_text(v_accepted) AS elem WHERE pg_catalog.btrim(elem) <> ''
            ) s;
            IF v_valid_arr IS NOT NULL THEN
              FOREACH v_target_text IN ARRAY v_valid_arr
              LOOP
                v_range_match := pg_catalog.regexp_match(v_target_text, '^(-?\d+(?:\.\d+)?)\s*(?:-|to|\.\.)\s*(-?\d+(?:\.\d+)?)$', 'i');
                IF v_range_match IS NOT NULL THEN
                  v_range_lo := LEAST(v_range_match[1]::numeric, v_range_match[2]::numeric);
                  v_range_hi := GREATEST(v_range_match[1]::numeric, v_range_match[2]::numeric);
                  IF v_num_student >= (v_range_lo - 0.000001) AND v_num_student <= (v_range_hi + 0.000001) THEN
                    v_is_correct := true;
                    EXIT;
                  END IF;
                ELSE
                  BEGIN
                    v_num_target := v_target_text::numeric;
                    IF pg_catalog.abs(v_num_student - v_num_target) < 0.05 THEN
                      v_is_correct := true;
                      EXIT;
                    END IF;
                  EXCEPTION WHEN OTHERS THEN
                    NULL;
                  END;
                END IF;
              END LOOP;
            END IF;
          END IF;
        ELSIF v_q_type = 'multiple_correct' THEN
          SELECT pg_catalog.array_agg(DISTINCT pg_catalog.upper(pg_catalog.btrim(x)) ORDER BY pg_catalog.upper(pg_catalog.btrim(x)))
          INTO v_target_set
          FROM (
            SELECT pg_catalog.unnest(pg_catalog.string_to_array(v_primary_ans, ',')) AS x
            UNION ALL
            SELECT elem AS x FROM pg_catalog.jsonb_array_elements_text(v_accepted) AS elem
          ) ts
          WHERE pg_catalog.btrim(x) <> '';

          IF pg_catalog.jsonb_typeof(v_resp_val) = 'array' THEN
            SELECT pg_catalog.array_agg(DISTINCT pg_catalog.upper(pg_catalog.btrim(el)) ORDER BY pg_catalog.upper(pg_catalog.btrim(el)))
            INTO v_student_arr
            FROM pg_catalog.jsonb_array_elements_text(v_resp_val) AS el
            WHERE pg_catalog.btrim(el) <> '';
          ELSE
            SELECT pg_catalog.array_agg(DISTINCT pg_catalog.upper(pg_catalog.btrim(el)) ORDER BY pg_catalog.upper(pg_catalog.btrim(el)))
            INTO v_student_arr
            FROM pg_catalog.unnest(pg_catalog.string_to_array(v_resp_text, ',')) AS el
            WHERE pg_catalog.btrim(el) <> '';
          END IF;

          IF v_target_set IS NOT NULL AND v_student_arr IS NOT NULL AND v_student_arr = v_target_set THEN
            v_is_correct := true;
          END IF;
        ELSE
          SELECT pg_catalog.array_agg(DISTINCT pg_catalog.upper(pg_catalog.btrim(x)))
          INTO v_valid_arr
          FROM (
            SELECT pg_catalog.unnest(pg_catalog.string_to_array(v_primary_ans, ',')) AS x
            UNION ALL
            SELECT elem AS x FROM pg_catalog.jsonb_array_elements_text(v_accepted) AS elem
          ) sq
          WHERE pg_catalog.btrim(x) <> '';

          IF v_valid_arr IS NOT NULL AND pg_catalog.upper(v_resp_text) = ANY(v_valid_arr) THEN
            v_is_correct := true;
          END IF;
        END IF;
      END IF;

      IF v_is_correct THEN
        v_correct_cnt := v_correct_cnt + 1;
        IF v_time_val IS NOT NULL AND v_time_val > 0 THEN
          v_corr_time_sum := v_corr_time_sum + v_time_val;
          v_corr_time_cnt := v_corr_time_cnt + 1;
        END IF;
      END IF;
    END LOOP;

    v_questions_out := v_questions_out || pg_catalog.jsonb_build_object(
      v_q_key,
      pg_catalog.jsonb_build_object(
        'attempted_count', v_attempted_cnt,
        'correct_count', v_correct_cnt,
        'correct_pct', COALESCE(pg_catalog.round((100.0 * v_correct_cnt) / NULLIF(v_total_students, 0), 1), 0),
        'attempt_accuracy_pct', COALESCE(pg_catalog.round((100.0 * v_correct_cnt) / NULLIF(v_attempted_cnt, 0), 1), 0),
        'avg_time_sec', CASE WHEN v_time_cnt > 0 THEN pg_catalog.round(v_time_sum / v_time_cnt)::integer ELSE 0 END,
        'correct_avg_time_sec', CASE WHEN v_corr_time_cnt > 0 THEN pg_catalog.round(v_corr_time_sum / v_corr_time_cnt)::integer ELSE 0 END
      )
    );
  END LOOP;

  RETURN pg_catalog.jsonb_build_object(
    'total_students', v_total_students,
    'questions', v_questions_out
  );
END;
$function$;

REVOKE ALL ON FUNCTION public.get_test_question_benchmarks(text, jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_test_question_benchmarks(text, jsonb) TO authenticated;

NOTIFY pgrst, 'reload schema';
