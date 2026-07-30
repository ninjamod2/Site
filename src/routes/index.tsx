import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowUpRight,
  Crown,
  Download,
  ImageIcon,
  MessageCircle,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trophy,
} from "lucide-react";

import { plansQuery, settingsQuery, siteLinksQuery, trackVisit, DEFAULT_SETTINGS, DEFAULT_LOGO_IMAGE } from "@/lib/store-data";

// No head() here: the home route inherits title/description/og/twitter from
// __root.tsx, and ships no og:image so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "preload", as: "image", href: DEFAULT_LOGO_IMAGE, fetchPriority: "high" },
    ],
  }),
  component: Index,
});


const FALLBACK_ANDROID = [
  { label: "1 Day", price: "₹149" },
  { label: "1 Week", price: "₹499" },
  { label: "1 Month", price: "₹1299" },
  { label: "2 Months", price: "₹1799" },
];

const FALLBACK_IOS = [
  { label: "1 Day", price: "₹199" },
  { label: "1 Week", price: "₹849" },
  { label: "1 Month", price: "₹2399" },
  { label: "2 Months", price: "₹3999" },
];


function Index() {
  useEffect(() => {
    void trackVisit();
  }, []);

  const { data: plans } = useQuery(plansQuery);
  const { data: settingsData } = useQuery(settingsQuery);
  const s = settingsData ?? DEFAULT_SETTINGS;
  const { data: linksData } = useQuery(siteLinksQuery);
  const links = linksData ?? {
    telegram_channel: "",
    telegram_admin: "",
    id_store_link: "",
    vip_files_link: "",
    youtuber_files_link: "",
  };
  const logoFont = s.logo_font || DEFAULT_SETTINGS.logo_font;
  const heroImage = s.hero_image_url || DEFAULT_LOGO_IMAGE;
  const onImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    if (e.currentTarget.src.endsWith(DEFAULT_LOGO_IMAGE)) return;
    e.currentTarget.src = DEFAULT_LOGO_IMAGE;
  };


  const byPlatform = (platform: string, fallback: Array<{ label: string; price: string }>) => {
    const rows = (plans ?? []).filter((p) => p.platform === platform);
    return rows.length ? rows.map((p) => ({ label: p.label, price: p.price })) : fallback;
  };
  const androidPacks = byPlatform("android", FALLBACK_ANDROID);
  const iosPacks = byPlatform("ios", FALLBACK_IOS);
  const stresserPacks = byPlatform("stresser", [
    { label: "1 Day", price: "₹199" },
    { label: "1 Week", price: "₹799" },
    { label: "1 Month", price: "₹2299" },
  ]);

  const assetTypes = [
    { icon: ImageIcon, title: "ID Store", body: "Premium gaming IDs and account bundles ready for buyers.", href: links.id_store_link },
    { icon: Trophy, title: "VIP Files", body: "Exclusive VIP-tier files, drops, and premium creator content.", href: links.vip_files_link },
    { icon: Sparkles, title: "YouTuber Files", body: "Ready-to-use files, overlays, and packs made for YouTubers.", href: links.youtuber_files_link },
  ];

  return (
    <main className="store-shell scanlines relative min-h-screen overflow-hidden bg-background text-foreground">
      <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3" aria-label="NINJA VIP STORE home">
          <span className="logo-pulse grid size-11 place-items-center overflow-hidden rounded-md border border-primary/60 bg-card">
            <img src={heroImage} onError={onImgError} loading="eager" decoding="async" fetchPriority="high" alt="Ninja mascot" className="size-full object-cover" />
          </span>
          <span className="font-display text-lg font-black uppercase tracking-wider">NINJA VIP STORE</span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground md:flex" aria-label="Main navigation">
          <a href="#assets" className="story-link transition hover:text-primary">Assets</a>
          <a href="#pricing" className="story-link transition hover:text-primary">Pricing</a>
          <a href="#contact" className="story-link transition hover:text-primary">Contact</a>
        </nav>
      </header>

      <section id="top" className="relative mx-auto grid min-h-[calc(100vh-84px)] w-full max-w-7xl items-center gap-10 px-4 pb-16 pt-6 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:px-8 lg:pb-20">
        <div className="grid-floor" aria-hidden="true" />
        <div className="glow-orb glow-orb--green" style={{ top: "10%", left: "-8%" }} aria-hidden="true" />
        <div className="glow-orb glow-orb--cyan" style={{ bottom: "5%", right: "-6%" }} aria-hidden="true" />
        <div className="glow-orb glow-orb--magenta" style={{ top: "40%", right: "30%" }} aria-hidden="true" />

        <div className="relative z-10 max-w-2xl">
          <div className="chip-neon mb-6 inline-flex items-center gap-2 rounded-md bg-card/70 px-3 py-2 text-sm font-bold uppercase tracking-wider text-primary backdrop-blur">
            <ShieldCheck className="size-4" aria-hidden="true" />
            {s.hero_tagline}
          </div>
          <h1 className="neon-title text-5xl font-black uppercase leading-none sm:text-6xl lg:text-7xl" style={{ fontFamily: logoFont }}>
            {(() => {
              const text = "NINJA VIP STORE";
              const letters = text.split("");
              const total = letters.length;
              const duration = 4.5;
              return letters.map((ch, i) => {
                if (ch === " ") return <span key={i} style={{ display: "inline-block", width: "0.35em" }} aria-hidden="true" />;
                const delay = -((total - 1 - i) / total) * duration;
                return (
                  <span key={i} className="neon-letter" style={{ animationDelay: `${delay.toFixed(3)}s` }}>
                    {ch}
                  </span>
                );
              });
            })()}
          </h1>






          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#pricing" className="cta-primary hover-scale inline-flex items-center justify-center gap-2 rounded-md px-6 py-4 text-sm font-black uppercase tracking-widest transition">
              View packs
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="cta-secondary hover-scale inline-flex items-center justify-center gap-2 rounded-md px-6 py-4 text-sm font-black uppercase tracking-widest transition">
              Telegram links
              <Send className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-3">
            {[
              ["120+", "Asset styles"],
              ["HD", "Mobile ready"],
              ["Fast", "Delivery"],
            ].map(([value, label]) => (
              <div key={label} className="stat-tile clip-esports rounded-md border border-primary/30 bg-card/70 p-4 backdrop-blur">
                <p className="font-display text-2xl font-black text-primary" style={{ textShadow: "0 0 16px color-mix(in oklab, var(--neon-green) 60%, transparent)" }}>{value}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual relative z-0">
          <div className="hero-ring" aria-hidden="true" />
          <div className="hero-image-frame neon-border clip-esports rounded-lg border border-primary/40 bg-card/50 p-2 backdrop-blur">
            <img
              src={heroImage}
              ref={(el) => { if (el?.complete) el.classList.add("is-loaded"); }}
              onError={onImgError}
              onLoad={(e) => e.currentTarget.classList.add("is-loaded")}

              loading="eager"
              decoding="async"
              fetchPriority="high"
              alt="Ninja VIP Store mascot with blue flame aura"
              width={1024}
              height={1024}
              className="hero-img-fade clip-esports aspect-square w-full rounded-md object-cover"
            />

          </div>
          <div className="float-badge left-badge chip-neon clip-esports rounded-md bg-card/90 p-4 backdrop-blur">
            <Smartphone className="mb-3 size-6 text-secondary" aria-hidden="true" />
            <p className="text-sm font-black uppercase tracking-wider">Android + iOS</p>
            <p className="mt-1 text-xs text-muted-foreground">Perfect mobile sizes</p>
          </div>
          <div className="float-badge right-badge chip-neon clip-esports rounded-md bg-card/90 p-4 backdrop-blur">
            <Download className="mb-3 size-6 text-accent" aria-hidden="true" />
            <p className="text-sm font-black uppercase tracking-wider">Instant Assets</p>
            <p className="mt-1 text-xs text-muted-foreground">Ready for posting</p>
          </div>
        </div>
      </section>


      <section id="assets" className="border-y border-border bg-muted/35 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase text-primary">Digital Assets</p>
            <h2 className="mt-3 font-display text-4xl font-black uppercase leading-tight sm:text-5xl">{s.assets_heading}</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {assetTypes.map((asset) => {
              const Icon = asset.icon;
              return (
                <a
                  key={asset.title}
                  href={asset.href}
                  target="_blank"
                  rel="noreferrer"
                  className="asset-card block rounded-lg border border-border bg-card p-6 shadow-panel transition hover:-translate-y-1 hover:border-primary"
                  aria-label={`Open ${asset.title} on Telegram`}
                >
                  <span className="grid size-12 place-items-center rounded-md bg-secondary text-secondary-foreground">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-black uppercase">{asset.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{asset.body}</p>
                </a>
              );
            })}

          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase text-primary">Pricing</p>
            <h2 className="mt-3 font-display text-4xl font-black uppercase leading-tight sm:text-5xl">Choose your asset pack</h2>
          </div>
          <p className="max-w-md text-sm font-semibold leading-6 text-muted-foreground">
            These packs are for legal creator graphics only: wallpapers, overlays, thumbnails, posters, banners, and templates.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <PricingPanel title="Android Packs" subtitle="Portrait-first assets for Android gamers" packs={androidPacks} adminLink={links.telegram_admin} featured />
          <PricingPanel title="iOS Packs" subtitle="Clean iPhone-ready creator bundles" packs={iosPacks} adminLink={links.telegram_admin} featured />
        </div>
        <div className="mt-5 grid gap-5">
          <PricingPanel title="Server Stresser Packs" subtitle="High-power stress testing plans" packs={stresserPacks} adminLink={links.telegram_admin} featured />
        </div>
      </section>

      <section id="contact" className="contact-band border-t border-border py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <p className="text-sm font-black uppercase text-primary">Order on Telegram</p>
            <h2 className="mt-3 font-display text-4xl font-black uppercase leading-tight sm:text-5xl">Join the VIP asset drop</h2>
          </div>
          <div className="rounded-lg border border-primary/30 bg-card p-6 shadow-neon-lg sm:p-8">
            <p className="text-lg font-semibold leading-8 text-muted-foreground">
              Tap the channel for latest packs or message admin for custom thumbnails, banners, clan posters, and tournament art.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <a href={links.telegram_channel} target="_blank" rel="noreferrer" className="cta-primary inline-flex items-center justify-center gap-2 rounded-md px-5 py-4 text-sm font-black uppercase transition">
                Telegram Channel
                <Send className="size-4" aria-hidden="true" />
              </a>
              <a href={links.telegram_admin} target="_blank" rel="noreferrer" className="cta-secondary inline-flex items-center justify-center gap-2 rounded-md px-5 py-4 text-sm font-black uppercase transition">
                Message Admin
                <MessageCircle className="size-4" aria-hidden="true" />
              </a>
              <a href={links.id_store_link} target="_blank" rel="noreferrer" className="cta-secondary inline-flex items-center justify-center gap-2 rounded-md px-5 py-4 text-sm font-black uppercase transition">
                ID Store
                <ImageIcon className="size-4" aria-hidden="true" />
              </a>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}

function PricingPanel({
  title,
  subtitle,
  packs,
  adminLink,
  featured = false,
}: {
  title: string;
  subtitle: string;
  packs: Array<{ label: string; price: string }>;
  adminLink: string;
  featured?: boolean;
}) {
  return (
    <article className={`pricing-panel rounded-lg border bg-card p-5 shadow-panel sm:p-6 ${featured ? "featured-panel" : "border-border"}`}>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-3xl font-black uppercase">{title}</h3>
          <p className="mt-2 text-sm font-semibold text-muted-foreground">{subtitle}</p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
          <Crown className="size-5" aria-hidden="true" />
        </span>
      </div>
      <div className="grid gap-3">
        {packs.map((pack) => {
          const message = `Hi Admin, I want to buy the ${title} - ${pack.label} plan (${pack.price}) from NINJA VIP STORE. Please share the payment details.`;
          const href = `${adminLink}?text=${encodeURIComponent(message)}`;
          return (
            <a
              key={pack.label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="price-row group block rounded-md border border-border bg-muted/45 p-4 transition hover:border-primary hover:bg-muted/70"
              aria-label={`Order ${title} ${pack.label} on Telegram`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="font-display text-xl font-black uppercase">{pack.label}</p>
                <p className="font-display text-3xl font-black text-primary">{pack.price}</p>
              </div>
              <p className="mt-2 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary/80 group-hover:text-primary">
                Order on Telegram <Send className="size-3" aria-hidden="true" />
              </p>
            </a>
          );
        })}
      </div>

    </article>
  );
}

