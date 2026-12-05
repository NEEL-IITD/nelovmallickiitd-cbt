-- ==============================================================================
-- Migration: Privacy-Safe Homepage Community Stats RPC
-- Function: public.get_homepage_community_stats() -> jsonb
-- Returns Top 5 Students (cumulative mock marks across unique submitted tests)
-- and Top 5 Most Attempted Tests, strictly excluding Admin (mallicknelov@gmail.com)
-- and removed legacy PTA rows. ZERO PII (no emails, phones, user_ids, or raw rows).
-- Safe for repeated idempotent execution.
-- ==============================================================================

CREATE OR REPLACE FUNCTION public.get_homepage_community_stats()
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  v_top_students jsonb := '[]'::jsonb;
  v_most_attempted jsonb := '[]'::jsonb;
BEGIN
  WITH filtered_raw AS (
    SELECT
      a.id,
      a.user_id,
      a.submitted_at,
      -- Canonicalize test_id so ptm-01 / jee-mains-ptm-01 deduplicate uniformly
      CASE
        WHEN pg_catalog.lower(pg_catalog.btrim(COALESCE(a.test_id, ''))) ~ '^(jee-mains-)?ptm[-_ ]*0*([0-9]+)$'
          THEN 'jee-mains-ptm-' || pg_catalog.lpad(
            pg_catalog.regexp_replace(
              pg_catalog.lower(pg_catalog.btrim(a.test_id)),
              '^(jee-mains-)?ptm[-_ ]*0*([0-9]+)$',
              '\2'
            ),
            2,
            '0'
          )
        WHEN pg_catalog.lower(pg_catalog.btrim(COALESCE(a.test_id, ''))) ~ '^(jee-mains-)?(?:astra|ftm)[-_ ]*0*([0-9]+)$'
          THEN 'astra-' || pg_catalog.lpad(
            pg_catalog.regexp_replace(
              pg_catalog.lower(pg_catalog.btrim(a.test_id)),
              '^(jee-mains-)?(?:astra|ftm)[-_ ]*0*([0-9]+)$',
              '\2'
            ),
            2,
            '0'
          )
        WHEN pg_catalog.lower(pg_catalog.btrim(COALESCE(a.test_id, ''))) ~ '^(jee-advanced-)?(?:karna|fta)[-_ ]*0*([0-9]+)$'
          THEN 'karna-' || pg_catalog.lpad(
            pg_catalog.regexp_replace(
              pg_catalog.lower(pg_catalog.btrim(a.test_id)),
              '^(jee-advanced-)?(?:karna|fta)[-_ ]*0*([0-9]+)$',
              '\2'
            ),
            2,
            '0'
          )
        ELSE pg_catalog.lower(pg_catalog.btrim(COALESCE(a.test_id, '')))
      END AS norm_test_id,
      -- Resolve marks across obtained_marks or optional score column safely
      COALESCE(
        NULLIF(pg_catalog.btrim(COALESCE(jb.j ->> 'obtained_marks', '')), '')::numeric,
        NULLIF(pg_catalog.btrim(COALESCE(jb.j ->> 'score', '')), '')::numeric,
        0
      ) AS marks_val,
      -- Resolve correct/wrong counts from top-level or mistake_tags JSONB safely
      COALESCE(
        NULLIF(pg_catalog.btrim(COALESCE(jb.j ->> 'correct_count', '')), '')::numeric,
        NULLIF(pg_catalog.btrim(COALESCE(a.mistake_tags ->> 'correct_count', '')), '')::numeric
      ) AS corr_cnt,
      COALESCE(
        NULLIF(pg_catalog.btrim(COALESCE(jb.j ->> 'wrong_count', '')), '')::numeric,
        NULLIF(pg_catalog.btrim(COALESCE(jb.j ->> 'incorrect_count', '')), '')::numeric,
        NULLIF(pg_catalog.btrim(COALESCE(a.mistake_tags ->> 'wrong_count', '')), '')::numeric,
        NULLIF(pg_catalog.btrim(COALESCE(a.mistake_tags ->> 'incorrect_count', '')), '')::numeric
      ) AS wrong_cnt,
      NULLIF(pg_catalog.btrim(COALESCE(jb.j ->> 'accuracy', '')), '')::numeric AS row_accuracy,
      -- Raw name priority without ever falling back to email addresses
      pg_catalog.regexp_replace(
        pg_catalog.btrim(
          COALESCE(
            NULLIF(pg_catalog.btrim(COALESCE(jb.j ->> 'student_name', '')), ''),
            NULLIF(pg_catalog.btrim(COALESCE(p.full_name, '')), ''),
            NULLIF(pg_catalog.btrim(COALESCE(u.raw_user_meta_data ->> 'full_name', '')), ''),
            NULLIF(pg_catalog.btrim(COALESCE(u.raw_user_meta_data ->> 'name', '')), ''),
            'Student'
          )
        ),
        '\s+',
        ' ',
        'g'
      ) AS candidate_name
    FROM public.test_attempts a
    CROSS JOIN LATERAL (SELECT pg_catalog.to_jsonb(a) AS j) jb
    LEFT JOIN public.profiles p ON p.id = a.user_id
    LEFT JOIN auth.users u ON u.id = a.user_id
    WHERE a.user_id IS NOT NULL
      AND pg_catalog.btrim(COALESCE(a.test_id, '')) <> ''
      -- Exclude active drafts ('in_progress'); support finalized 'submitted' & legacy finalized 'completed'
      AND COALESCE(NULLIF(pg_catalog.btrim(COALESCE(jb.j ->> 'status', '')), ''), 'completed') IN ('submitted', 'completed')
      AND COALESCE(NULLIF(pg_catalog.btrim(COALESCE(jb.j ->> 'test_type', '')), ''), 'mock') = 'mock'
      AND pg_catalog.lower(COALESCE(a.test_id, '')) NOT LIKE '%chapter%'
      -- Exclude removed legacy PTA tests so deleted papers never skew metrics or render dead links
      AND pg_catalog.lower(COALESCE(a.test_id, '')) NOT LIKE '%pta%'
      -- Strictly exclude Admin accounts (mallicknelov@gmail.com)
      AND (p.role IS NULL OR p.role <> 'admin')
      AND pg_catalog.lower(pg_catalog.btrim(COALESCE(
        p.email,
        u.email,
        jb.j ->> 'email',
        jb.j ->> 'student_email',
        ''
      ))) NOT IN ('mallicknelov@gmail.com', 'nelovmallick@gmail.com', 'nelovmallick@iitd.ac.in')
  ),
  -- One official earliest submitted attempt per (user_id, test_id)
  unique_attempts AS (
    SELECT DISTINCT ON (fr.user_id, fr.norm_test_id)
      fr.user_id,
      fr.norm_test_id,
      fr.submitted_at,
      fr.marks_val,
      fr.corr_cnt,
      fr.wrong_cnt,
      fr.row_accuracy,
      CASE
        WHEN fr.candidate_name = '' OR pg_catalog.strpos(fr.candidate_name, '@') > 0
          THEN 'Student'
        ELSE fr.candidate_name
      END AS safe_name,
      CASE
        WHEN GREATEST(COALESCE(fr.corr_cnt, 0), 0) + GREATEST(COALESCE(fr.wrong_cnt, 0), 0) > 0
          THEN LEAST(
            100.0,
            GREATEST(
              0.0,
              100.0 * GREATEST(COALESCE(fr.corr_cnt, 0), 0)
              / NULLIF(GREATEST(COALESCE(fr.corr_cnt, 0), 0) + GREATEST(COALESCE(fr.wrong_cnt, 0), 0), 0)
            )
          )
        ELSE LEAST(100.0, GREATEST(0.0, COALESCE(fr.row_accuracy, 0)))
      END AS effective_accuracy
    FROM filtered_raw fr
    ORDER BY fr.user_id, fr.norm_test_id, fr.submitted_at ASC NULLS LAST, fr.id ASC
  ),
  student_agg AS (
    SELECT
      ua.user_id,
      COALESCE(
        NULLIF(MAX(CASE WHEN ua.safe_name <> 'Student' THEN ua.safe_name ELSE NULL END), ''),
        'Student'
      ) AS resolved_name,
      COALESCE(SUM(COALESCE(ua.marks_val, 0)), 0) AS total_marks,
      COUNT(*)::int AS tests_count,
      COALESCE(pg_catalog.round(AVG(ua.effective_accuracy), 0), 0)::int AS avg_accuracy_pct,
      MIN(ua.submitted_at) AS first_submitted_at
    FROM unique_attempts ua
    GROUP BY ua.user_id
  ),
  student_formatted AS (
    SELECT
      sa.*,
      pg_catalog.string_to_array(sa.resolved_name, ' ') AS words,
      pg_catalog.regexp_replace(sa.resolved_name, '[^a-zA-Z0-9 ]', '', 'g') AS alpha_name
    FROM student_agg sa
  ),
  top_students_ranked AS (
    SELECT
      pg_catalog.row_number() OVER (
        ORDER BY
          sf.total_marks DESC,
          sf.avg_accuracy_pct DESC,
          sf.tests_count DESC,
          sf.first_submitted_at ASC NULLS LAST
      )::int AS rank,
      CASE
        WHEN pg_catalog.array_length(sf.words, 1) >= 2
          AND pg_catalog.regexp_replace(sf.words[pg_catalog.array_length(sf.words, 1)], '[^a-zA-Z0-9]', '', 'g') <> ''
          THEN sf.words[1] || ' ' || pg_catalog.upper(
            pg_catalog.left(
              pg_catalog.regexp_replace(sf.words[pg_catalog.array_length(sf.words, 1)], '[^a-zA-Z0-9]', '', 'g'),
              1
            )
          ) || '.'
        WHEN pg_catalog.array_length(sf.words, 1) >= 1 AND sf.words[1] <> ''
          THEN sf.words[1]
        ELSE 'Student'
      END AS display_name,
      CASE
        WHEN pg_catalog.array_length(sf.words, 1) >= 2
          AND pg_catalog.regexp_replace(sf.words[1], '[^a-zA-Z0-9]', '', 'g') <> ''
          AND pg_catalog.regexp_replace(sf.words[pg_catalog.array_length(sf.words, 1)], '[^a-zA-Z0-9]', '', 'g') <> ''
          THEN pg_catalog.upper(
            pg_catalog.left(pg_catalog.regexp_replace(sf.words[1], '[^a-zA-Z0-9]', '', 'g'), 1)
            || pg_catalog.left(pg_catalog.regexp_replace(sf.words[pg_catalog.array_length(sf.words, 1)], '[^a-zA-Z0-9]', '', 'g'), 1)
          )
        WHEN pg_catalog.char_length(pg_catalog.regexp_replace(sf.alpha_name, '\s+', '', 'g')) >= 2
          THEN pg_catalog.upper(pg_catalog.left(pg_catalog.regexp_replace(sf.alpha_name, '\s+', '', 'g'), 2))
        WHEN pg_catalog.char_length(pg_catalog.regexp_replace(sf.alpha_name, '\s+', '', 'g')) = 1
          THEN pg_catalog.upper(pg_catalog.regexp_replace(sf.alpha_name, '\s+', '', 'g')) || 'S'
        ELSE 'ST'
      END AS initials,
      pg_catalog.round(sf.total_marks, 0)::numeric AS total_marks,
      sf.tests_count,
      sf.avg_accuracy_pct
    FROM student_formatted sf
    ORDER BY
      sf.total_marks DESC,
      sf.avg_accuracy_pct DESC,
      sf.tests_count DESC,
      sf.first_submitted_at ASC NULLS LAST
    LIMIT 5
  ),
  test_counts AS (
    SELECT
      CASE
        WHEN ua.norm_test_id LIKE 'jee-mains-ptm-%'
          THEN pg_catalog.replace(ua.norm_test_id, 'jee-mains-', '')
        ELSE ua.norm_test_id
      END AS test_id,
      COUNT(*)::int AS attempts_count
    FROM unique_attempts ua
    GROUP BY ua.norm_test_id
    ORDER BY COUNT(*) DESC, 1 ASC
    LIMIT 5
  ),
  most_attempted_ranked AS (
    SELECT
      pg_catalog.row_number() OVER (ORDER BY tc.attempts_count DESC, tc.test_id ASC)::int AS rank,
      tc.test_id,
      tc.attempts_count
    FROM test_counts tc
  )
  SELECT
    COALESCE(
      (
        SELECT pg_catalog.jsonb_agg(
          pg_catalog.jsonb_build_object(
            'rank', tsr.rank,
            'display_name', tsr.display_name,
            'initials', tsr.initials,
            'total_marks', tsr.total_marks,
            'tests_count', tsr.tests_count,
            'avg_accuracy_pct', tsr.avg_accuracy_pct
          )
          ORDER BY tsr.rank ASC
        )
        FROM top_students_ranked tsr
      ),
      '[]'::jsonb
    ),
    COALESCE(
      (
        SELECT pg_catalog.jsonb_agg(
          pg_catalog.jsonb_build_object(
            'rank', mar.rank,
            'test_id', mar.test_id,
            'attempts_count', mar.attempts_count
          )
          ORDER BY mar.rank ASC
        )
        FROM most_attempted_ranked mar
      ),
      '[]'::jsonb
    )
  INTO v_top_students, v_most_attempted;

  RETURN pg_catalog.jsonb_build_object(
    'top_students', COALESCE(v_top_students, '[]'::jsonb),
    'most_attempted_tests', COALESCE(v_most_attempted, '[]'::jsonb),
    'updated_at', pg_catalog.to_char(pg_catalog.clock_timestamp() AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"')
  );
END;
$function$;

REVOKE ALL ON FUNCTION public.get_homepage_community_stats() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_homepage_community_stats() TO anon, authenticated;
