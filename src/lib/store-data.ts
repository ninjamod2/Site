import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type Plan = {
  id: string;
  platform: string;
  label: string;
  price: string;
  sort_order: number;
};

export const LOGO_FONTS = [
  { name: "Wallpoet", css: '"Wallpoet", system-ui' },
  { name: "Black Ops One", css: '"Black Ops One", system-ui' },
  { name: "Audiowide", css: '"Audiowide", system-ui' },
  { name: "Bungee Inline", css: '"Bungee Inline", system-ui' },
  { name: "Rubik Mono One", css: '"Rubik Mono One", system-ui' },
  { name: "Faster One", css: '"Faster One", system-ui' },
  { name: "Monoton", css: '"Monoton", system-ui' },
];

export const DEFAULT_LOGO_IMAGE =
  "/__l5e/assets-v1/b205e3b4-d3cb-4eb6-b451-5f8677c384a4/ninja-logo.gif";

export const DEFAULT_SETTINGS: Record<string, string> = {
  telegram_channel: "https://t.me/+gJHMH0J6oPs2ZjM1",
  telegram_admin: "https://t.me/NINJAGAMEROP",
  id_store_link: "https://t.me/+XJA_yf7flP80MGVl",
  vip_files_link: "https://t.me/+gJHMH0J6oPs2ZjM1",
  youtuber_files_link: "https://t.me/+gJHMH0J6oPs2ZjM1",
  hero_tagline: "Legit digital gaming assets",
  assets_heading: "Store ready for gamers & creators",
  logo_font: LOGO_FONTS[0].css,
  hero_image_url: DEFAULT_LOGO_IMAGE,
};

export const SETTING_LABELS: Record<string, string> = {
  telegram_channel: "Telegram Channel Link",
  telegram_admin: "Admin Telegram Link",
  id_store_link: "ID Store Link",
  vip_files_link: "VIP Files Link",
  youtuber_files_link: "YouTuber Files Link",
  hero_tagline: "Hero Tagline Text",
  assets_heading: "Assets Section Heading",
  hero_image_url: "Logo / Hero Image URL",
};


export const plansQuery = queryOptions({
  queryKey: ["plans"],
  queryFn: async (): Promise<Plan[]> => {
    const { data, error } = await supabase
      .from("plans")
      .select("id, platform, label, price, sort_order")
      .order("platform")
      .order("sort_order");
    if (error) throw error;
    return data ?? [];
  },
});

export const settingsQuery = queryOptions({
  queryKey: ["site_settings"],
  queryFn: async (): Promise<Record<string, string>> => {
    const { data, error } = await supabase.from("site_settings").select("key, value");
    if (error) throw error;
    const map = { ...DEFAULT_SETTINGS };
    for (const row of data ?? []) map[row.key] = row.value;
    return map;
  },
});

let tracked = false;

export async function trackVisit() {
  if (typeof window === "undefined" || tracked) return;
  tracked = true;
  let sessionId = sessionStorage.getItem("nvs-session");
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem("nvs-session", sessionId);
  }
  const device = /Android/i.test(navigator.userAgent)
    ? "android"
    : /iPhone|iPad|iPod/i.test(navigator.userAgent)
      ? "ios"
      : /Mobi/i.test(navigator.userAgent)
        ? "mobile"
        : "desktop";
  await supabase.from("page_views").insert({
    path: window.location.pathname,
    referrer: document.referrer || null,
    device,
    session_id: sessionId,
  });
}
