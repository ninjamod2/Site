import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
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

// Using the local ninja mascot image (works both locally and on deployed site)
const NINJA_LOGO_URL = "/ninja-mascot.png";

// No head() here: the home route inherits title/description/og/twitter from
// __root.tsx, and ships no og:image so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  component: Index,
});

const LOGO_FONTS = [
  { name: "Wallpoet", css: '"Wallpoet", system-ui' },
  { name: "Black Ops One", css: '"Black Ops One", system-ui' },
  { name: "Audiowide", css: '"Audiowide", system-ui' },
  { name: "Bungee Inline", css: '"Bungee Inline", system-ui' },
  { name: "Rubik Mono One", css: '"Rubik Mono One", system-ui' },
  { name: "Faster One", css: '"Faster One", system-ui' },
  { name: "Monoton", css: '"Monoton", system-ui' },
];


const androidPacks = [
  { label: "1 Day", price: "₹149" },
  { label: "1 Week", price: "₹499" },
  { label: "1 Month", price: "₹1299" },
  { label: "2 Months", price: "₹1799" },
];

const iosPacks = [
  { label: "1 Day", price: "₹199" },
  { label: "1 Week", price: "₹849" },
  { label: "1 Month", price: "₹2399" },
  { label: "2 Months", price: "₹3999" },
];


const assetTypes = [
  { icon: ImageIcon, title: "ID Store", body: "Premium gaming IDs and account bundles ready for buyers.", href: "https://t.me/+XJA_yf7flP80MGVl" },
  { icon: Trophy, title: "VIP Files", body: "Exclusive VIP-tier files, drops, and premium creator content.", href: "https://t.me/+gJHMH0J6oPs2ZjM1" },
  { icon: Sparkles, title: "YouTuber Files", body: "Ready-to-use files, overlays, and packs made for YouTubers.", href: "https://t.me/+gJHMH0J6oPs2ZjM1" },

];

function Index() {
  const [logoFont, setLogoFont] = useState<string>(LOGO_FONTS[0].css);

  // Restore saved font on mount
  useEffect(() => {
    const saved = localStorage.getItem("ninja-logo-font");
    if (saved) setLogoFont(saved);
  }, []);

  // Smooth scroll for all in-page hash links (prevents instant jump)
  useEffect(() => {
    const handleHashClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      const sectionId = href.slice(1);
      const section = document.getElementById(sectionId);
      if (!section) return;
      e.preventDefault();
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      // Update URL hash without jumping
      window.history.pushState(null, "", href);
    };
    document.addEventListener("click", handleHashClick);
    return () => document.removeEventListener("click", handleHashClick);
  }, []);

  const pickFont = useCallback((css: string) => {
    setLogoFont(css);
    localStorage.setItem("ninja-logo-font", css);
  }, []);

  return (
    <main className="store-shell scanlines relative min-h-screen overflow-hidden bg-background text-foreground">
      <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3" aria-label="NINJA VIP STORE home">
          <span className="logo-pulse grid size-11 place-items-center overflow-hidden rounded-md border border-primary/60 bg-card">
            <img
              src={NINJA_LOGO_URL}
              alt="Ninja mascot"
              className="size-full object-cover"
              onError={(e) => {
                const img = e.currentTarget;
                if (!img.src.includes("ninja-placeholder.svg")) {
                  img.src = "/ninja-placeholder.svg";
                }
              }}
            />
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
            Legit digital gaming assets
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

          <div className="mt-5 flex flex-wrap gap-2" role="radiogroup" aria-label="Logo font picker">
            {LOGO_FONTS.map((f) => {
              const active = f.css === logoFont;
              return (
                <button
                  key={f.name}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => pickFont(f.css)}
                  style={{ fontFamily: f.css }}
                  className={`rounded-md border px-3 py-2 text-sm uppercase tracking-wider transition ${active ? "border-primary bg-primary/15 text-primary shadow-neon-lg" : "border-border bg-card/60 text-muted-foreground hover:border-primary hover:text-primary"}`}
                >
                  {f.name}
                </button>
              );
            })}
          </div>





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
          <div className="hero-ring ninja-glow-ring" aria-hidden="true" />
          <div className="hero-image-frame neon-border clip-esports rounded-lg border border-primary/40 bg-card/50 p-2 backdrop-blur">
            <img
              src={NINJA_LOGO_URL}
              alt="Ninja VIP Store mascot with blue flame aura"
              width={1024}
              height={1024}
              className="ninja-breathe clip-esports aspect-square w-full rounded-md object-cover"
              onError={(e) => {
                const img = e.currentTarget;
                if (!img.src.includes("ninja-placeholder.svg")) {
                  img.src = "/ninja-placeholder.svg";
                }
              }}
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
            <h2 className="mt-3 font-display text-4xl font-black uppercase leading-tight sm:text-5xl">Store ready for gamers & creators</h2>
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
          <PricingPanel title="Android Packs" subtitle="Portrait-first assets for Android gamers" packs={androidPacks} />
          <PricingPanel title="iOS Packs" subtitle="Clean iPhone-ready creator bundles" packs={iosPacks} featured />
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
              <a href="https://t.me/+gJHMH0J6oPs2ZjM1" target="_blank" rel="noreferrer" className="cta-primary inline-flex items-center justify-center gap-2 rounded-md px-5 py-4 text-sm font-black uppercase transition">
                Telegram Channel
                <Send className="size-4" aria-hidden="true" />
              </a>
              <a href="https://t.me/NINJAGAMEROP" target="_blank" rel="noreferrer" className="cta-secondary inline-flex items-center justify-center gap-2 rounded-md px-5 py-4 text-sm font-black uppercase transition">
                Message Admin
                <MessageCircle className="size-4" aria-hidden="true" />
              </a>
              <a href="https://t.me/+XJA_yf7flP80MGVl" target="_blank" rel="noreferrer" className="cta-secondary inline-flex items-center justify-center gap-2 rounded-md px-5 py-4 text-sm font-black uppercase transition">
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
  featured = false,
}: {
  title: string;
  subtitle: string;
  packs: Array<{ label: string; price: string }>;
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
          const href = `https://t.me/NINJAGAMEROP?text=${encodeURIComponent(message)}`;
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

