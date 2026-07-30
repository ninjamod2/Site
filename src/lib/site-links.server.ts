import { supabaseAdmin } from "@/integrations/supabase/client.server";

export const LINK_KEYS = [
  "telegram_channel",
  "telegram_admin",
  "id_store_link",
  "vip_files_link",
  "youtuber_files_link",
] as const;

export type SiteLinks = Record<(typeof LINK_KEYS)[number], string>;

const FALLBACK_LINKS: SiteLinks = {
  telegram_channel: "https://t.me/+gJHMH0J6oPs2ZjM1",
  telegram_admin: "https://t.me/NINJAGAMEROP",
  id_store_link: "https://t.me/+XJA_yf7flP80MGVl",
  vip_files_link: "https://t.me/+gJHMH0J6oPs2ZjM1",
  youtuber_files_link: "https://t.me/+gJHMH0J6oPs2ZjM1",
};

export async function fetchSiteLinks(): Promise<SiteLinks> {
  const links: SiteLinks = { ...FALLBACK_LINKS };
  const { data, error } = await supabaseAdmin
    .from("site_settings")
    .select("key, value")
    .in("key", LINK_KEYS as unknown as string[]);
  if (error) return links;
  for (const row of data ?? []) {
    if ((LINK_KEYS as readonly string[]).includes(row.key) && row.value) {
      links[row.key as keyof SiteLinks] = row.value;
    }
  }
  return links;
}
