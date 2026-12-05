-- ==============================================================================
-- Migration: Harden Existing public.site_reviews RLS & Guard Trigger
-- NON-DESTRUCTIVE: Does NOT drop/recreate public.site_reviews or delete rows.
-- Safe for repeated idempotent execution.
-- ==============================================================================

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_catalog.pg_constraint
    WHERE conrelid = 'public.site_reviews'::regclass
      AND conname = 'site_reviews_user_id_unique'
  ) THEN
    ALTER TABLE public.site_reviews
      ADD CONSTRAINT site_reviews_user_id_unique UNIQUE (user_id);
  END IF;
EXCEPTION
  WHEN duplicate_object THEN NULL;
  WHEN duplicate_table THEN NULL;
END;
$$;

ALTER TABLE public.site_reviews ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.site_reviews FROM PUBLIC;
GRANT SELECT ON public.site_reviews TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_reviews TO authenticated;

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
  v_email := pg_catalog.lower(pg_catalog.btrim(COALESCE((SELECT auth.jwt()) ->> 'email', '')));
  v_is_admin := (v_email = 'mallicknelov@gmail.com');

  NEW.student_name := pg_catalog.left(pg_catalog.btrim(COALESCE(NEW.student_name, '')), 80);
  IF pg_catalog.char_length(NEW.student_name) < 1 THEN
    NEW.student_name := 'JEE Aspirant';
  END IF;

  NEW.comment := pg_catalog.btrim(COALESCE(NEW.comment, ''));
  NEW.target_exam := COALESCE(NULLIF(pg_catalog.btrim(COALESCE(NEW.target_exam, '')), ''), 'JEE 2027');
  IF NEW.target_exam NOT IN ('JEE 2027', 'JEE 2028', 'Dropper', 'Class 12', 'Class 11') THEN
    NEW.target_exam := 'JEE 2027';
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.created_at := pg_catalog.now();
    NEW.updated_at := pg_catalog.now();
    IF NOT v_is_admin THEN
      NEW.user_id := (SELECT auth.uid());
      NEW.is_approved := true;
      NEW.is_featured := false;
    END IF;
  ELSIF TG_OP = 'UPDATE' THEN
    NEW.created_at := OLD.created_at;
    NEW.updated_at := pg_catalog.now();
    NEW.user_id := OLD.user_id;
    IF NOT v_is_admin THEN
      -- Strictly prevent non-admin students from altering moderation/featured flags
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
    OR (SELECT auth.uid()) = user_id
    OR pg_catalog.lower(COALESCE((SELECT auth.jwt()) ->> 'email', '')) = 'mallicknelov@gmail.com'
  );

CREATE POLICY "site_reviews_insert_own"
  ON public.site_reviews
  FOR INSERT
  TO authenticated
  WITH CHECK (
    (SELECT auth.uid()) = user_id
    AND (
      is_featured = false
      OR pg_catalog.lower(COALESCE((SELECT auth.jwt()) ->> 'email', '')) = 'mallicknelov@gmail.com'
    )
  );

CREATE POLICY "site_reviews_update_own_or_admin"
  ON public.site_reviews
  FOR UPDATE
  TO authenticated
  USING (
    (SELECT auth.uid()) = user_id
    OR pg_catalog.lower(COALESCE((SELECT auth.jwt()) ->> 'email', '')) = 'mallicknelov@gmail.com'
  )
  WITH CHECK (
    (SELECT auth.uid()) = user_id
    OR pg_catalog.lower(COALESCE((SELECT auth.jwt()) ->> 'email', '')) = 'mallicknelov@gmail.com'
  );

CREATE POLICY "site_reviews_delete_own_or_admin"
  ON public.site_reviews
  FOR DELETE
  TO authenticated
  USING (
    (SELECT auth.uid()) = user_id
    OR pg_catalog.lower(COALESCE((SELECT auth.jwt()) ->> 'email', '')) = 'mallicknelov@gmail.com'
  );
