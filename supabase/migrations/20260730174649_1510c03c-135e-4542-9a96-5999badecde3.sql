-- 1. Tighten always-true INSERT policy on page_views
DROP POLICY IF EXISTS "Anyone can record a visit" ON public.page_views;
CREATE POLICY "Anyone can record a site visit"
ON public.page_views FOR INSERT TO anon, authenticated
WITH CHECK (
  path LIKE '/%'
  AND char_length(path) <= 200
  AND (referrer IS NULL OR char_length(referrer) <= 300)
  AND (device IS NULL OR char_length(device) <= 40)
  AND (session_id IS NULL OR char_length(session_id) <= 100)
);

-- 2. Revoke EXECUTE on SECURITY DEFINER / trigger-only functions from API roles
REVOKE ALL ON FUNCTION public.handle_new_user_role() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.set_updated_at() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;

-- 3. site_settings: only non-sensitive display keys are public
DROP POLICY IF EXISTS "Settings are public" ON public.site_settings;
CREATE POLICY "Public display settings are readable"
ON public.site_settings FOR SELECT TO anon, authenticated
USING (key NOT IN ('telegram_channel', 'telegram_admin', 'id_store_link'));

CREATE POLICY "Admins read all settings"
ON public.site_settings FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'::app_role));