import { useMemo, useState } from "react";
import { toast } from "sonner";
import { LogOut, Plus, RefreshCw, Save, ShieldCheck, Trash2, Upload } from "lucide-react";

import { DEFAULT_SETTINGS, LOGO_FONTS, SETTING_LABELS, type Plan } from "@/lib/store-data";

export const DEMO_EMAIL = "demo@ninjavipstore.in";
export const DEMO_PASSWORD = "demo1234";

const inputClass =
  "w-full rounded-md border border-border bg-muted/40 px-3 py-2 text-sm text-foreground outline-none transition focus:border-primary";
const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-black uppercase tracking-wider text-primary-foreground transition hover:opacity-90 disabled:opacity-50";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm font-bold uppercase tracking-wider text-muted-foreground transition hover:border-primary hover:text-primary";

const DEMO_PLANS: Plan[] = [
  { id: "d1", platform: "android", label: "1 Day", price: "₹149", sort_order: 1 },
  { id: "d2", platform: "android", label: "1 Week", price: "₹599", sort_order: 2 },
  { id: "d3", platform: "android", label: "1 Month", price: "₹1499", sort_order: 3 },
  { id: "d4", platform: "android", label: "2 Month", price: "₹2599", sort_order: 4 },
  { id: "d5", platform: "ios", label: "1 Day", price: "₹299", sort_order: 1 },
  { id: "d6", platform: "ios", label: "1 Week", price: "₹999", sort_order: 2 },
  { id: "d7", platform: "ios", label: "1 Month", price: "₹2499", sort_order: 3 },
  { id: "d8", platform: "ios", label: "2 Month", price: "₹3999", sort_order: 4 },
  { id: "d9", platform: "server", label: "1 Day", price: "₹199", sort_order: 1 },
  { id: "d10", platform: "server", label: "1 Week", price: "₹799", sort_order: 2 },
  { id: "d11", platform: "server", label: "1 Month", price: "₹2299", sort_order: 3 },
];

const DEMO_DAY_COUNTS = [42, 58, 51, 73, 66, 89, 104, 97, 118, 132, 121, 156, 149, 187];

function demoStats() {
  const now = Date.now();
  const days = DEMO_DAY_COUNTS.map((count, i) => ({
    day: new Date(now - (13 - i) * 86400_000).toISOString().slice(5, 10),
    count,
  }));
  const total = days.reduce((a, d) => a + d.count, 0);
  return {
    total: total + 4820,
    today: days[13].count,
    week: days.slice(7).reduce((a, d) => a + d.count, 0),
    unique: Math.round((total + 4820) * 0.62),
    devices: { mobile: 3894, desktop: 1420, tablet: 268, unknown: 74 } as Record<string, number>,
    days,
  };
}

export function AdminDemoDashboard({ onExit }: { onExit: () => void }) {
  const [tab, setTab] = useState<"stats" | "plans" | "settings" | "account">("stats");

  return (
    <main className="store-shell min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-4 flex items-center gap-3">
          <ShieldCheck className="size-6 text-primary" aria-hidden="true" />
          <h1 className="font-display text-3xl font-black uppercase tracking-wider">Admin Panel</h1>
        </div>

        <div className="mb-6 rounded-md border border-primary/40 bg-primary/10 px-4 py-3 text-xs font-bold uppercase tracking-wider text-primary">
          Demo mode — sample data only. Yahan kiye gaye changes save nahi honge.
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(["stats", "plans", "settings", "account"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-md border px-4 py-2 text-sm font-black uppercase tracking-wider transition ${
                  tab === t
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-border bg-card text-muted-foreground hover:text-primary"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <button className={btnGhost} onClick={onExit}>
            <LogOut className="size-4" /> Exit demo
          </button>
        </div>

        {tab === "stats" && <DemoStats />}
        {tab === "plans" && <DemoPlans />}
        {tab === "settings" && <DemoSettings />}
        {tab === "account" && <DemoAccount />}
      </div>
    </main>
  );
}

function DemoStats() {
  const stats = useMemo(demoStats, []);
  const max = Math.max(1, ...stats.days.map((d) => d.count));

  return (
    <div className="grid gap-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-black uppercase">Visitor Statistics</h2>
        <button className={btnGhost} onClick={() => toast.info("Demo mode — sample data")}>
          <RefreshCw className="size-4" /> Refresh
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        {[
          ["Total Visits", stats.total],
          ["Last 24h", stats.today],
          ["Last 7 Days", stats.week],
          ["Unique Visitors", stats.unique],
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-lg border border-primary/30 bg-card p-4">
            <p className="font-display text-3xl font-black text-primary">{value as number}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-card p-5">
        <h3 className="text-sm font-black uppercase tracking-wider text-muted-foreground">Last 14 days</h3>
        <div className="mt-5 flex h-40 items-end gap-1.5">
          {stats.days.map((d) => (
            <div key={d.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2" title={`${d.day}: ${d.count}`}>
              <div className="w-full rounded-sm bg-primary/70" style={{ height: `${Math.max(3, (d.count / max) * 132)}px` }} />
              <span className="text-[10px] text-muted-foreground">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-5">
        <h3 className="text-sm font-black uppercase tracking-wider text-muted-foreground">Devices</h3>
        <div className="mt-4 grid gap-2 sm:grid-cols-4">
          {Object.entries(stats.devices).map(([device, count]) => (
            <div key={device} className="rounded-md border border-border bg-muted/40 p-3">
              <p className="font-display text-xl font-black text-primary">{count}</p>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{device}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DemoPlans() {
  const [draft, setDraft] = useState<Plan[]>(DEMO_PLANS);

  const update = (id: string, patch: Partial<Plan>) =>
    setDraft((d) => d.map((p) => (p.id === id ? { ...p, ...patch } : p)));

  return (
    <div className="grid gap-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-black uppercase">Pricing Plans</h2>
        <button className={btnPrimary} onClick={() => toast.info("Demo mode — changes save nahi honge")}>
          <Save className="size-4" /> Save all
        </button>
      </div>
      {["android", "ios", "server"].map((platform) => (
        <div key={platform} className="rounded-lg border border-border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-xl font-black uppercase">{platform} Packs</h3>
            <button
              className={btnGhost}
              onClick={() =>
                setDraft((d) => [
                  ...d,
                  {
                    id: `demo-${Date.now()}`,
                    platform,
                    label: "New Plan",
                    price: "₹0",
                    sort_order: d.filter((p) => p.platform === platform).length + 1,
                  },
                ])
              }
            >
              <Plus className="size-4" /> Add
            </button>
          </div>
          <div className="grid gap-2">
            {draft
              .filter((p) => p.platform === platform)
              .map((p) => (
                <div key={p.id} className="grid grid-cols-[1fr_auto_auto] gap-2 sm:grid-cols-[2fr_1fr_auto_auto]">
                  <input className={inputClass} value={p.label} onChange={(e) => update(p.id, { label: e.target.value })} placeholder="Label" />
                  <input className={inputClass} value={p.price} onChange={(e) => update(p.id, { price: e.target.value })} placeholder="Price" />
                  <input
                    className={`${inputClass} w-16`}
                    type="number"
                    value={p.sort_order}
                    onChange={(e) => update(p.id, { sort_order: Number(e.target.value) })}
                  />
                  <button
                    className={btnGhost}
                    onClick={() => setDraft((d) => d.filter((x) => x.id !== p.id))}
                    aria-label="Delete plan"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function DemoSettings() {
  const [draft, setDraft] = useState<Record<string, string>>({ ...DEFAULT_SETTINGS });

  return (
    <div className="grid gap-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-black uppercase">Site Links & Text</h2>
        <button className={btnPrimary} onClick={() => toast.info("Demo mode — changes save nahi honge")}>
          <Save className="size-4" /> Save
        </button>
      </div>
      <div className="grid gap-4 rounded-lg border border-border bg-card p-5">
        {Object.keys(SETTING_LABELS).map((key) => (
          <label key={key} className="grid gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-muted-foreground">{SETTING_LABELS[key]}</span>
            <input className={inputClass} value={draft[key] ?? ""} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })} />
          </label>
        ))}
      </div>

      <div className="grid gap-3 rounded-lg border border-border bg-card p-5">
        <span className="text-xs font-black uppercase tracking-wider text-muted-foreground">Current Logo / Hero Image</span>
        <img
          src={draft.hero_image_url || DEFAULT_SETTINGS.hero_image_url}
          alt="Demo site logo preview"
          className="size-32 rounded-md border border-border object-cover"
        />
        <button type="button" className={btnGhost} onClick={() => toast.info("Demo mode — upload disabled")}>
          <Upload className="size-4" /> Upload image from device
        </button>
        <p className="text-xs text-muted-foreground">PNG, JPG, GIF or WEBP — max 10MB.</p>
      </div>

      <div className="grid gap-3 rounded-lg border border-border bg-card p-5">
        <span className="text-xs font-black uppercase tracking-wider text-muted-foreground">Title Font (NINJA VIP STORE)</span>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Title font picker">
          {LOGO_FONTS.map((f) => {
            const active = (draft.logo_font ?? DEFAULT_SETTINGS.logo_font) === f.css;
            return (
              <button
                key={f.name}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setDraft({ ...draft, logo_font: f.css })}
                style={{ fontFamily: f.css }}
                className={`rounded-md border px-3 py-2 text-sm uppercase tracking-wider transition ${active ? "border-primary bg-primary/15 text-primary" : "border-border bg-muted/40 text-muted-foreground hover:border-primary hover:text-primary"}`}
              >
                {f.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function DemoAccount() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="font-display text-xl font-black uppercase">Change Email</h2>
        <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">
          Current: <span className="text-primary">{DEMO_EMAIL}</span>
        </p>
        <div className="mt-4 grid gap-3">
          <input className={inputClass} type="email" placeholder="New email" defaultValue="" />
          <button className={btnPrimary} onClick={() => toast.info("Demo mode — changes save nahi honge")}>
            <Save className="size-4" /> Update email
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="font-display text-xl font-black uppercase">Change Password</h2>
        <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">Minimum 6 characters</p>
        <div className="mt-4 grid gap-3">
          <input className={inputClass} type="password" placeholder="New password" />
          <input className={inputClass} type="password" placeholder="Confirm new password" />
          <button className={btnPrimary} onClick={() => toast.info("Demo mode — changes save nahi honge")}>
            <Save className="size-4" /> Update password
          </button>
        </div>
      </div>
    </div>
  );
}
