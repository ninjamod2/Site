DROP POLICY IF EXISTS "Public display settings are readable" ON public.site_settings;
CREATE POLICY "Public display settings are readable"
ON public.site_settings FOR SELECT TO anon, authenticated
USING (key NOT IN ('telegram_channel','telegram_admin','id_store_link','vip_files_link','youtuber_files_link'));