-- ==============================================================================
-- Admin Test & Question Editor + Live Answer Key Re-Evaluation Engine
-- Strictly Admin-Locked to mallicknelov@gmail.com | Public Read-Only Overrides
-- ==============================================================================

-- 1. Create public.question_overrides table
CREATE TABLE IF NOT EXISTS public.question_overrides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  test_id text NOT NULL,
  question_id text NOT NULL,
  question_text text,
  options jsonb,
  correct_answer text,
  accepted_answers jsonb,
  is_bonus boolean NOT NULL DEFAULT false,
  bonus_mode text NOT NULL DEFAULT 'attempted' CHECK (bonus_mode IN ('all', 'attempted')),
  explanation text,
  question_image_url text,
  option_image_urls jsonb,
  solution_image_url text,
  change_note text,
  updated_by text,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT question_overrides_test_question_unique UNIQUE (test_id, question_id)
);

CREATE INDEX IF NOT EXISTS idx_question_overrides_test_id
  ON public.question_overrides (test_id, question_id);

-- Expose table cleanly to Supabase Data API with strict RLS
GRANT SELECT ON TABLE public.question_overrides TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON TABLE public.question_overrides TO authenticated;

ALTER TABLE public.question_overrides ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "question_overrides_select_public" ON public.question_overrides;
CREATE POLICY "question_overrides_select_public"
  ON public.question_overrides
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "question_overrides_admin_insert" ON public.question_overrides;
CREATE POLICY "question_overrides_admin_insert"
  ON public.question_overrides
  FOR INSERT
  TO authenticated
  WITH CHECK (LOWER(COALESCE(auth.jwt() ->> 'email', '')) = 'mallicknelov@gmail.com');

DROP POLICY IF EXISTS "question_overrides_admin_update" ON public.question_overrides;
CREATE POLICY "question_overrides_admin_update"
  ON public.question_overrides
  FOR UPDATE
  TO authenticated
  USING (LOWER(COALESCE(auth.jwt() ->> 'email', '')) = 'mallicknelov@gmail.com')
  WITH CHECK (LOWER(COALESCE(auth.jwt() ->> 'email', '')) = 'mallicknelov@gmail.com');

DROP POLICY IF EXISTS "question_overrides_admin_delete" ON public.question_overrides;
CREATE POLICY "question_overrides_admin_delete"
  ON public.question_overrides
  FOR DELETE
  TO authenticated
  USING (LOWER(COALESCE(auth.jwt() ->> 'email', '')) = 'mallicknelov@gmail.com');

-- 2. Add additive regraded_at timestamp to public.test_attempts (strictly non-destructive)
ALTER TABLE public.test_attempts
  ADD COLUMN IF NOT EXISTS regraded_at timestamptz;

-- Ensure Admin can SELECT all submitted test_attempts cleanly (already permitted via is_admin(), reinforced idempotently)
DROP POLICY IF EXISTS "test_attempts_select_policy" ON public.test_attempts;
CREATE POLICY "test_attempts_select_policy"
  ON public.test_attempts
  FOR SELECT
  TO authenticated
  USING (((SELECT auth.uid()) = user_id) OR (SELECT public.is_admin()));

-- 3. Create Supabase Storage bucket `question-images` + Admin-only write policies
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'question-images',
  'question-images',
  true,
  5242880,
  ARRAY['image/png', 'image/jpeg', 'image/webp']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "question_images_select_public" ON storage.objects;
CREATE POLICY "question_images_select_public"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'question-images');

DROP POLICY IF EXISTS "question_images_admin_insert" ON storage.objects;
CREATE POLICY "question_images_admin_insert"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'question-images'
    AND LOWER(COALESCE(auth.jwt() ->> 'email', '')) = 'mallicknelov@gmail.com'
  );

DROP POLICY IF EXISTS "question_images_admin_update" ON storage.objects;
CREATE POLICY "question_images_admin_update"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'question-images'
    AND LOWER(COALESCE(auth.jwt() ->> 'email', '')) = 'mallicknelov@gmail.com'
  )
  WITH CHECK (
    bucket_id = 'question-images'
    AND LOWER(COALESCE(auth.jwt() ->> 'email', '')) = 'mallicknelov@gmail.com'
  );

DROP POLICY IF EXISTS "question_images_admin_delete" ON storage.objects;
CREATE POLICY "question_images_admin_delete"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'question-images'
    AND LOWER(COALESCE(auth.jwt() ->> 'email', '')) = 'mallicknelov@gmail.com'
  );

-- 4. Safe Admin-Only Retroactive Re-Grading RPC
-- Updates ONLY scoring columns on public.test_attempts; NEVER touches responses, timings, user_id, or submitted_at.
CREATE OR REPLACE FUNCTION public.admin_update_regraded_attempts(p_updates jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_email text := LOWER(COALESCE(auth.jwt() ->> 'email', ''));
  v_item jsonb;
  v_attempt_id uuid;
  v_updated_count integer := 0;
  v_total_requested integer := 0;
  v_regraded_at timestamptz := now();
BEGIN
  IF v_email <> 'mallicknelov@gmail.com' OR NOT public.is_admin() THEN
    RAISE EXCEPTION 'Unauthorized: Admin access required';
  END IF;

  IF p_updates IS NULL OR jsonb_typeof(p_updates) <> 'array' THEN
    RETURN jsonb_build_object(
      'updated_count', 0,
      'total_requested', 0,
      'regraded_at', v_regraded_at
    );
  END IF;

  FOR v_item IN SELECT value FROM jsonb_array_elements(p_updates)
  LOOP
    v_total_requested := v_total_requested + 1;
    BEGIN
      v_attempt_id := (v_item ->> 'attempt_id')::uuid;
    EXCEPTION WHEN OTHERS THEN
      CONTINUE;
    END;

    UPDATE public.test_attempts AS ta
    SET
      obtained_marks = COALESCE((v_item ->> 'score')::numeric, (v_item ->> 'obtained_marks')::numeric, ta.obtained_marks),
      total_marks = COALESCE((v_item ->> 'total_marks')::numeric, ta.total_marks),
      percentage = COALESCE((v_item ->> 'percentage')::numeric, ta.percentage),
      accuracy = COALESCE((v_item ->> 'accuracy')::numeric, ta.accuracy),
      estimated_rank_label = COALESCE(NULLIF(v_item ->> 'estimated_rank_label', ''), ta.estimated_rank_label),
      subject_breakdown = COALESCE(v_item -> 'subject_scores', v_item -> 'subject_breakdown', ta.subject_breakdown),
      mistake_tags = COALESCE(ta.mistake_tags, '{}'::jsonb) || jsonb_build_object(
        'attempted_count', COALESCE((v_item -> 'attempted_count'), ta.mistake_tags -> 'attempted_count'),
        'correct_count', COALESCE((v_item -> 'correct_count'), ta.mistake_tags -> 'correct_count'),
        'partial_count', COALESCE((v_item -> 'partial_count'), ta.mistake_tags -> 'partial_count'),
        'incorrect_count', COALESCE((v_item -> 'wrong_count'), (v_item -> 'incorrect_count'), ta.mistake_tags -> 'incorrect_count'),
        'unattempted_count', COALESCE((v_item -> 'unattempted_count'), ta.mistake_tags -> 'unattempted_count'),
        'regraded_at', v_regraded_at
      ),
      regraded_at = COALESCE((v_item ->> 'regraded_at')::timestamptz, v_regraded_at),
      updated_at = now()
    WHERE ta.id = v_attempt_id
      AND COALESCE(ta.status, 'completed') <> 'in_progress';

    IF FOUND THEN
      v_updated_count := v_updated_count + 1;
    END IF;
  END LOOP;

  RETURN jsonb_build_object(
    'updated_count', v_updated_count,
    'total_requested', v_total_requested,
    'regraded_at', v_regraded_at
  );
END;
$function$;

REVOKE ALL ON FUNCTION public.admin_update_regraded_attempts(jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.admin_update_regraded_attempts(jsonb) TO authenticated;
