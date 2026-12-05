-- ==============================================================================
-- Live Student Website Reviews Table & Hardened RLS Policies
-- One review per student account (unique user_id), admin moderation locked strictly
-- to mallicknelov@gmail.com. Safe for repeated execution (idempotent).
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.site_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  student_name text NOT NULL,
  target_exam text NOT NULL DEFAULT 'JEE 2027',
  rating int NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text NOT NULL CHECK (char_length(trim(comment)) BETWEEN 10 AND 600),
  is_approved boolean NOT NULL DEFAULT true,
  is_featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT site_reviews_user_id_unique UNIQUE (user_id),
  CONSTRAINT site_reviews_target_exam_check CHECK (
    target_exam IN ('JEE 2027', 'JEE 2028', 'Dropper', 'Class 12', 'Class 11')
  )
);

CREATE INDEX IF NOT EXISTS idx_site_reviews_public_listing
  ON public.site_reviews (is_approved, is_featured DESC, updated_at DESC);

ALTER TABLE public.site_reviews ENABLE ROW LEVEL SECURITY;

-- Grant table permissions cleanly
REVOKE ALL ON public.site_reviews FROM PUBLIC;
GRANT SELECT ON public.site_reviews TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_reviews TO authenticated;

-- Guard trigger: auto-update updated_at and protect moderation columns from non-admin writes
CREATE OR REPLACE FUNCTION public.guard_site_reviews_write()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_email text;
  v_is_admin boolean;
BEGIN
  v_email := lower(trim(coalesce(auth.jwt() ->> 'email', '')));
  v_is_admin := (v_email = 'mallicknelov@gmail.com');

  NEW.student_name := left(trim(coalesce(NEW.student_name, '')), 80);
  IF char_length(NEW.student_name) < 1 THEN
    NEW.student_name := 'JEE Aspirant';
  END IF;

  NEW.comment := trim(coalesce(NEW.comment, ''));
  NEW.target_exam := coalesce(nullif(trim(NEW.target_exam), ''), 'JEE 2027');
  IF NEW.target_exam NOT IN ('JEE 2027', 'JEE 2028', 'Dropper', 'Class 12', 'Class 11') THEN
    NEW.target_exam := 'JEE 2027';
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.created_at := now();
    NEW.updated_at := now();
    IF NOT v_is_admin THEN
      NEW.user_id := auth.uid();
      NEW.is_approved := true;
      NEW.is_featured := false;
    END IF;
  ELSIF TG_OP = 'UPDATE' THEN
    NEW.created_at := OLD.created_at;
    NEW.updated_at := now();
    NEW.user_id := OLD.user_id;
    IF NOT v_is_admin THEN
      NEW.is_approved := OLD.is_approved;
      NEW.is_featured := OLD.is_featured;
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_guard_site_reviews_write ON public.site_reviews;
CREATE TRIGGER trg_guard_site_reviews_write
  BEFORE INSERT OR UPDATE ON public.site_reviews
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_site_reviews_write();

-- Cleanly drop & recreate hardened RLS policies
DROP POLICY IF EXISTS "site_reviews_select_public_or_owner_or_admin" ON public.site_reviews;
DROP POLICY IF EXISTS "site_reviews_insert_own" ON public.site_reviews;
DROP POLICY IF EXISTS "site_reviews_update_own_or_admin" ON public.site_reviews;
DROP POLICY IF EXISTS "site_reviews_delete_own_or_admin" ON public.site_reviews;

CREATE POLICY "site_reviews_select_public_or_owner_or_admin"
  ON public.site_reviews
  FOR SELECT
  TO anon, authenticated
  USING (
    is_approved = true
    OR auth.uid() = user_id
    OR lower(coalesce(auth.jwt() ->> 'email', '')) = 'mallicknelov@gmail.com'
  );

CREATE POLICY "site_reviews_insert_own"
  ON public.site_reviews
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id
  );

CREATE POLICY "site_reviews_update_own_or_admin"
  ON public.site_reviews
  FOR UPDATE
  TO authenticated
  USING (
    auth.uid() = user_id
    OR lower(coalesce(auth.jwt() ->> 'email', '')) = 'mallicknelov@gmail.com'
  )
  WITH CHECK (
    auth.uid() = user_id
    OR lower(coalesce(auth.jwt() ->> 'email', '')) = 'mallicknelov@gmail.com'
  );

CREATE POLICY "site_reviews_delete_own_or_admin"
  ON public.site_reviews
  FOR DELETE
  TO authenticated
  USING (
    auth.uid() = user_id
    OR lower(coalesce(auth.jwt() ->> 'email', '')) = 'mallicknelov@gmail.com'
  );
