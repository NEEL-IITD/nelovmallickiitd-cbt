-- ==============================================================================
-- Migration: Featured YouTube Videos Table & Admin-Only RLS
-- Table: public.featured_videos
-- Public (anon, authenticated) can read active rows ONLY (is_active = true).
-- All writes (INSERT/UPDATE/DELETE) and inactive reads locked strictly to
-- mallicknelov@gmail.com. Safe for repeated idempotent execution.
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.featured_videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id text NOT NULL UNIQUE CHECK (video_id ~ '^[A-Za-z0-9_-]{11}$'),
  title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 2 AND 160),
  tag text NOT NULL DEFAULT 'Lecture' CHECK (char_length(trim(tag)) BETWEEN 1 AND 40),
  sort_order int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_featured_videos_active_order
  ON public.featured_videos (is_active, sort_order ASC, created_at DESC);

ALTER TABLE public.featured_videos ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.featured_videos FROM PUBLIC;
GRANT SELECT ON public.featured_videos TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.featured_videos TO authenticated;

CREATE OR REPLACE FUNCTION public.touch_featured_videos_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  NEW.video_id := pg_catalog.btrim(COALESCE(NEW.video_id, ''));
  NEW.title := pg_catalog.btrim(COALESCE(NEW.title, ''));
  NEW.tag := COALESCE(NULLIF(pg_catalog.btrim(COALESCE(NEW.tag, '')), ''), 'Lecture');
  IF TG_OP = 'INSERT' THEN
    NEW.created_at := COALESCE(NEW.created_at, pg_catalog.now());
  ELSE
    NEW.created_at := OLD.created_at;
  END IF;
  NEW.updated_at := pg_catalog.now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_featured_videos_updated_at ON public.featured_videos;
CREATE TRIGGER trg_featured_videos_updated_at
  BEFORE INSERT OR UPDATE ON public.featured_videos
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_featured_videos_updated_at();

DROP POLICY IF EXISTS "featured_videos_public_read_active" ON public.featured_videos;
DROP POLICY IF EXISTS "featured_videos_auth_read_active_or_admin" ON public.featured_videos;
DROP POLICY IF EXISTS "featured_videos_admin_insert" ON public.featured_videos;
DROP POLICY IF EXISTS "featured_videos_admin_update" ON public.featured_videos;
DROP POLICY IF EXISTS "featured_videos_admin_delete" ON public.featured_videos;

CREATE POLICY "featured_videos_public_read_active"
  ON public.featured_videos
  FOR SELECT
  TO anon
  USING (is_active = true);

CREATE POLICY "featured_videos_auth_read_active_or_admin"
  ON public.featured_videos
  FOR SELECT
  TO authenticated
  USING (
    is_active = true
    OR lower(coalesce((SELECT auth.jwt()) ->> 'email', '')) = 'mallicknelov@gmail.com'
  );

CREATE POLICY "featured_videos_admin_insert"
  ON public.featured_videos
  FOR INSERT
  TO authenticated
  WITH CHECK (
    lower(coalesce((SELECT auth.jwt()) ->> 'email', '')) = 'mallicknelov@gmail.com'
  );

CREATE POLICY "featured_videos_admin_update"
  ON public.featured_videos
  FOR UPDATE
  TO authenticated
  USING (
    lower(coalesce((SELECT auth.jwt()) ->> 'email', '')) = 'mallicknelov@gmail.com'
  )
  WITH CHECK (
    lower(coalesce((SELECT auth.jwt()) ->> 'email', '')) = 'mallicknelov@gmail.com'
  );

CREATE POLICY "featured_videos_admin_delete"
  ON public.featured_videos
  FOR DELETE
  TO authenticated
  USING (
    lower(coalesce((SELECT auth.jwt()) ->> 'email', '')) = 'mallicknelov@gmail.com'
  );
