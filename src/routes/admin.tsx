import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { LogOut, Plus, RefreshCw, Save, ShieldCheck, Trash2, Upload } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { plansQuery, settingsQuery, SETTING_LABELS, LOGO_FONTS, DEFAULT_SETTINGS, type Plan } from "@/lib/store-data";
import { AdminDemoDashboard, DEMO_EMAIL, DEMO_PASSWORD } from "@/components/AdminDemo";


export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Panel | NINJA VIP STORE" },
      { name: "description", content: "Private admin panel to manage NINJA VIP STORE pricing, links, and visitor statistics." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Admin Panel | NINJA VIP STORE" },
      { property: "og:description", content: "Manage store pricing, links, and visitor statistics." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  ssr: false,
  component: AdminPage,
});

const inputClass =
  "w-full rounded-md border border-border bg-muted/40 px-3 py-2 text-sm text-foreground outline-none transition focus:border-primary";
const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-black uppercase tracking-wider text-primary-foreground transition hover:opacity-90 disabled:opacity-50";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm font-bold uppercase tracking-wider text-muted-foreground transition hover:border-primary hover:text-primary";

function AdminPage() {
  const [userId, setUserId] = useState<string | null>(null);
  const [demo, setDemo] = useState(false);
  const [ready, setReady] = useState(false);


  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUserId(session?.user?.id ?? null);
    });
    supabase.auth.getSession().then(({ data }) => {
      setUserId(data.session?.user?.id ?? null);
      setReady(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const roleQ = useQuery({
    queryKey: ["is-admin", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId!)
        .eq("role", "admin")
        .maybeSingle();
      if (error) throw error;
      return !!data;
    },
  });

  if (demo) return <AdminDemoDashboard onExit={() => setDemo(false)} />;
  if (!ready) return <Shell><p className="text-muted-foreground">Loading…</p></Shell>;
  if (!userId) return <Shell><AuthCard onDemo={() => setDemo(true)} /></Shell>;

  if (roleQ.isLoading) return <Shell><p className="text-muted-foreground">Checking access…</p></Shell>;
  if (!roleQ.data)
    return (
      <Shell>
        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="font-display text-2xl font-black uppercase">No admin access</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            This account is not an admin. Sign in with the owner account.
          </p>
          <button className={`${btnGhost} mt-4`} onClick={() => supabase.auth.signOut()}>
            <LogOut className="size-4" /> Sign out
          </button>
        </div>
      </Shell>
    );

  return <Dashboard />;
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="store-shell min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-8 flex items-center gap-3">
          <ShieldCheck className="size-6 text-primary" aria-hidden="true" />
          <h1 className="font-display text-3xl font-black uppercase tracking-wider">Admin Panel</h1>
        </div>
        {children}
      </div>
    </main>
  );
}

function AuthCard({ onDemo }: { onDemo: () => void }) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Signed in");
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
        if (data.session) {
          toast.success("Account created and signed in");
        } else {
          toast.success("Account created. Check your email to confirm, then sign in.");
          setMode("signin");
        }
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-md rounded-lg border border-primary/30 bg-card p-6 shadow-neon-lg">
      <div className="mb-6 flex flex-col items-center gap-3">
        <div className="admin-logo-glow">
          <img
            src={DEFAULT_SETTINGS.hero_image_url}
            alt="NINJAMODS logo"
            className="size-24 rounded-full object-cover"
            loading="eager"
            decoding="async"
          />
        </div>
        <p className="admin-logo-text font-display text-2xl font-black uppercase tracking-[0.25em] text-primary">
          NINJAMODS
        </p>
      </div>
      <h2 className="font-display text-2xl font-black uppercase">
        {mode === "signin" ? "Admin Login" : "Create Admin Account"}
      </h2>

      <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        First account created becomes the store admin.
      </p>
      <div className="mt-6 grid gap-3">
        <input className={inputClass} type="email" placeholder="Email" value={email} required onChange={(e) => setEmail(e.target.value)} />
        <input className={inputClass} type="password" placeholder="Password" value={password} required minLength={6} onChange={(e) => setPassword(e.target.value)} />
        <button className={btnPrimary} disabled={busy}>{mode === "signin" ? "Sign in" : "Sign up"}</button>
      </div>
      <button
        type="button"
        className="mt-4 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
        onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
      >
        {mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in"}
      </button>

      <div className="mt-6 rounded-md border border-dashed border-primary/40 bg-primary/5 p-4">
        <p className="text-xs font-black uppercase tracking-wider text-primary">Demo Login</p>
        <p className="mt-1 text-xs text-muted-foreground">
          ID: <span className="text-foreground">{DEMO_EMAIL}</span> · Password:{" "}
          <span className="text-foreground">{DEMO_PASSWORD}</span>
        </p>
        <button
          type="button"
          className={`${btnGhost} mt-3 w-full`}
          onClick={() => {
            setEmail(DEMO_EMAIL);
            setPassword(DEMO_PASSWORD);
            onDemo();
          }}
        >
          Enter demo admin panel
        </button>
      </div>
    </form>

  );
}

function Dashboard() {
  const [tab, setTab] = useState<"stats" | "plans" | "settings" | "account">("stats");
  return (
    <Shell>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {(["stats", "plans", "settings", "account"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-md border px-4 py-2 text-sm font-black uppercase tracking-wider transition ${
                tab === t ? "border-primary bg-primary/15 text-primary" : "border-border bg-card text-muted-foreground hover:text-primary"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <button className={btnGhost} onClick={() => supabase.auth.signOut()}>
          <LogOut className="size-4" /> Sign out
        </button>
      </div>
      {tab === "stats" && <StatsPanel />}
      {tab === "plans" && <PlansPanel />}
      {tab === "settings" && <SettingsPanel />}
      {tab === "account" && <AccountPanel />}
    </Shell>
  );
}

function AccountPanel() {
  const [currentEmail, setCurrentEmail] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busyEmail, setBusyEmail] = useState(false);
  const [busyPass, setBusyPass] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setCurrentEmail(data.user?.email ?? ""));
  }, []);

  const changeEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyEmail(true);
    try {
      const { error } = await supabase.auth.updateUser(
        { email: newEmail.trim() },
        { emailRedirectTo: `${window.location.origin}/admin` },
      );
      if (error) throw error;
      toast.success("Confirmation link bheja gaya — naye email me confirm karo.");
      setNewEmail("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Email update failed");
    } finally {
      setBusyEmail(false);
    }
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Passwords match nahi kar rahe");
      return;
    }
    setBusyPass(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      toast.success("Password update ho gaya");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Password update failed");
    } finally {
      setBusyPass(false);
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <form onSubmit={changeEmail} className="rounded-lg border border-border bg-card p-6">
        <h2 className="font-display text-xl font-black uppercase">Change Email</h2>
        <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">
          Current: <span className="text-primary">{currentEmail || "—"}</span>
        </p>
        <div className="mt-4 grid gap-3">
          <input
            className={inputClass}
            type="email"
            required
            placeholder="New email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
          />
          <button className={btnPrimary} disabled={busyEmail}>
            <Save className="size-4" /> Update email
          </button>
        </div>
      </form>

      <form onSubmit={changePassword} className="rounded-lg border border-border bg-card p-6">
        <h2 className="font-display text-xl font-black uppercase">Change Password</h2>
        <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">Minimum 6 characters</p>
        <div className="mt-4 grid gap-3">
          <input
            className={inputClass}
            type="password"
            required
            minLength={6}
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <input
            className={inputClass}
            type="password"
            required
            minLength={6}
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button className={btnPrimary} disabled={busyPass}>
            <Save className="size-4" /> Update password
          </button>
        </div>
      </form>
    </div>
  );
}


function StatsPanel() {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["page-views"],
    refetchInterval: 10_000,
    refetchIntervalInBackground: false,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("page_views")
        .select("created_at, device, referrer, session_id")
        .order("created_at", { ascending: false })
        .limit(5000);
      if (error) throw error;
      return data ?? [];
    },
  });


  const stats = useMemo(() => {
    const rows = q.data ?? [];
    const now = Date.now();
    const since = (h: number) => rows.filter((r) => now - new Date(r.created_at).getTime() < h * 3600_000);
    const devices: Record<string, number> = {};
    for (const r of rows) devices[r.device ?? "unknown"] = (devices[r.device ?? "unknown"] ?? 0) + 1;
    const days: { day: string; count: number }[] = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now - i * 86400_000);
      const key = d.toISOString().slice(0, 10);
      days.push({ day: key.slice(5), count: rows.filter((r) => r.created_at.slice(0, 10) === key).length });
    }
    return {
      total: rows.length,
      today: since(24).length,
      week: since(24 * 7).length,
      unique: new Set(rows.map((r) => r.session_id)).size,
      devices,
      days,
    };
  }, [q.data]);

  const max = Math.max(1, ...stats.days.map((d) => d.count));

  return (
    <div className="grid gap-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-black uppercase">Visitor Statistics</h2>
        <button className={btnGhost} onClick={() => qc.invalidateQueries({ queryKey: ["page-views"] })}>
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
          {Object.entries(stats.devices).length === 0 && <p className="text-sm text-muted-foreground">No data yet.</p>}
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

function PlansPanel() {
  const qc = useQueryClient();
  const q = useQuery(plansQuery);
  const [draft, setDraft] = useState<Plan[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (q.data) setDraft(q.data);
  }, [q.data]);

  const update = (id: string, patch: Partial<Plan>) =>
    setDraft((d) => d.map((p) => (p.id === id ? { ...p, ...patch } : p)));

  const save = async () => {
    setBusy(true);
    try {
      for (const p of draft) {
        const { error } = await supabase
          .from("plans")
          .update({ label: p.label, price: p.price, platform: p.platform, sort_order: p.sort_order })
          .eq("id", p.id);
        if (error) throw error;
      }
      toast.success("Plans saved");
      qc.invalidateQueries({ queryKey: ["plans"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const addPlan = async (platform: string) => {
    const { error } = await supabase
      .from("plans")
      .insert({ platform, label: "New Plan", price: "₹0", sort_order: draft.filter((p) => p.platform === platform).length + 1 });
    if (error) return toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["plans"] });
  };

  const removePlan = async (id: string) => {
    const { error } = await supabase.from("plans").delete().eq("id", id);
    if (error) return toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["plans"] });
  };

  return (
    <div className="grid gap-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-black uppercase">Pricing Plans</h2>
        <button className={btnPrimary} onClick={save} disabled={busy}>
          <Save className="size-4" /> Save all
        </button>
      </div>
      {["android", "ios"].map((platform) => (
        <div key={platform} className="rounded-lg border border-border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-xl font-black uppercase">{platform} Packs</h3>
            <button className={btnGhost} onClick={() => addPlan(platform)}>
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
                  <button className={btnGhost} onClick={() => removePlan(p.id)} aria-label="Delete plan">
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

function SettingsPanel() {
  const qc = useQueryClient();
  const q = useQuery(settingsQuery);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  const uploadImage = async (file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image 10MB se choti honi chahiye");
      return;
    }
    setUploading(true);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "png";
      const path = `logo/${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from("site-assets")
        .upload(path, file, { cacheControl: "31536000", upsert: true, contentType: file.type });
      if (upErr) throw upErr;
      const { data, error: signErr } = await supabase.storage
        .from("site-assets")
        .createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
      if (signErr || !data?.signedUrl) throw signErr ?? new Error("URL banane me dikkat");
      setDraft((d) => ({ ...d, hero_image_url: data.signedUrl }));
      toast.success("Image upload ho gayi — ab Save dabao");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    if (q.data) setDraft(q.data);
  }, [q.data]);

  const save = async () => {
    setBusy(true);
    try {
      const rows = Object.entries(draft).map(([key, value]) => ({ key, value }));
      const { error } = await supabase.from("site_settings").upsert(rows, { onConflict: "key" });
      if (error) throw error;
      toast.success("Settings saved");
      qc.invalidateQueries({ queryKey: ["site_settings"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-black uppercase">Site Links & Text</h2>
        <button className={btnPrimary} onClick={save} disabled={busy}>
          <Save className="size-4" /> Save
        </button>
      </div>
      <div className="grid gap-4 rounded-lg border border-border bg-card p-5">
        {Object.keys(SETTING_LABELS).map((key) => (
          <label key={key} className="grid gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-muted-foreground">
              {SETTING_LABELS[key]}
            </span>
            <input
              className={inputClass}
              value={draft[key] ?? ""}
              onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
            />
          </label>
        ))}
      </div>

      <div className="grid gap-3 rounded-lg border border-border bg-card p-5">
        <span className="text-xs font-black uppercase tracking-wider text-muted-foreground">
          Current Logo / Hero Image
        </span>
        <img
          src={draft.hero_image_url || DEFAULT_SETTINGS.hero_image_url}
          alt="Current site logo preview"
          className="size-32 rounded-md border border-border object-cover"
        />
        <label className={`${btnGhost} cursor-pointer`}>
          <Upload className="size-4" />
          {uploading ? "Uploading..." : "Upload image from device"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            disabled={uploading}
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) uploadImage(file);
            }}
          />
        </label>
        <p className="text-xs text-muted-foreground">
          PNG, JPG, GIF or WEBP — max 10MB. Upload ke baad Save dabana zaroori hai.
        </p>
        <button
          type="button"
          className={btnGhost}
          onClick={() => setDraft({ ...draft, hero_image_url: DEFAULT_SETTINGS.hero_image_url })}
        >
          Reset to default ninja image
        </button>
      </div>



      <div className="grid gap-3 rounded-lg border border-border bg-card p-5">
        <span className="text-xs font-black uppercase tracking-wider text-muted-foreground">
          Title Font (NINJA VIP STORE)
        </span>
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
