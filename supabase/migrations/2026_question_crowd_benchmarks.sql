-- ==============================================================================
-- Privacy-Safe Question-Level Crowd Benchmarks RPC
-- Returns anonymized per-question aggregates ONLY (Zero PII, Zero Admin Skew)
-- Excludes mallicknelov@gmail.com & admin role attempts; 1 attempt per user_id
-- ==============================================================================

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
  v_q_rec record;
  v_attempt_rec record;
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
  v_t_item text;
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
  v_k_rec record;
BEGIN
  -- 1. Canonicalize test_id identically to leaderboard matching rules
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

  -- 2. Safely merge live public.question_overrides if table exists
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

  -- 3. Snapshot anonymized per-user latest completed submission in-memory (read-only STABLE; excluding Admin)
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
    WHERE COALESCE(a.status, 'completed') = 'completed'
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

  -- 4. Collect all question keys from passed p_answer_key + observed attempt keys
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

  -- 5. Compute anonymized aggregate counts & AFK-capped timing metrics per question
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

      -- Strictly preserve "0", 0, Option A, and non-empty arrays as valid attempts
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

      -- Read AFK-capped question timing (cap at 900s = 15 mins)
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

      -- Evaluate correctness with full portal parity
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
            -- Build target list from primary + accepted_answers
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
          -- single_correct / matching_list / fallback MCQ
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

REVOKE ALL ON FUNCTION public.get_test_question_benchmarks(text, jsonb) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.get_test_question_benchmarks(text, jsonb) FROM anon;
GRANT EXECUTE ON FUNCTION public.get_test_question_benchmarks(text, jsonb) TO authenticated;

NOTIFY pgrst, 'reload schema';
