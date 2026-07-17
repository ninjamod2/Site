
# Plan: BGMI VIP STORE — Full Gaming/Neon Vibe Upgrade

Goal: current design ko aur zyada aggressive gaming/esports feel dena — bolder neon glow, animated background, sharper typography, aur interactive hover effects. Kaam sirf frontend/presentation layer me hoga.

## Visual direction

- **Palette**: Neon Mint base (deep black `#0a0a0f` background, electric green `#00ff9d` primary, cyan `#00e5ff` secondary accent, hot magenta `#ff2bd6` tertiary spark for CTAs).
- **Typography**: Display font swap to a sharper esports-style face (Orbitron ya Rajdhani for headings, Space Grotesk for body) — via `<link>` in `__root.tsx` head, aur `@theme` tokens in `src/styles.css`.
- **Mood**: Cyberpunk arcade — grid floor, scanlines, glow trails, chromatic edge on headings.

## Background & atmosphere

- Animated **neon grid floor** (CSS perspective grid moving perpetually) behind hero.
- Soft **radial glow orbs** (green + cyan) floating with slow drift keyframes.
- Subtle **scanline overlay** (thin repeating gradient, ~4% opacity) across whole page.
- **Noise/grain** utility on top for texture depth.

## Hero section

- Massive headline "BGMI VIP STORE" with:
  - Layered text-shadow neon glow (green outer, cyan inner).
  - Slight glitch/flicker animation on load.
  - Chromatic aberration effect (double-offset colored shadow).
- Tagline gets a typing/reveal via `animate-fade-in`.
- CTA buttons redesigned:
  - Primary "VIEW PACKS" — solid neon green, hard shadow, on hover: scale + intensified glow + arrow slide.
  - Secondary "TELEGRAM LINKS" — outlined cyan, animated border shimmer.
- Floating stat cards (120+, HD, Fast) — glass panels with neon border, hover lift.
- Hero mockup image gets rotating conic-gradient glow ring behind it.

## Section polish

- **Assets grid**: cards with dark glass bg, neon border on hover, corner "clip-path" cut for esports card look, badge chips with glow.
- **Pricing**: tier cards with animated gradient border (rotating conic), "POPULAR" tier gets pulsing magenta glow.
- **Contact/Telegram**: full-width neon CTA band with animated grid backdrop.
- **Navbar**: sticky with backdrop-blur, logo crown gets pulse glow, links get `story-link` underline in neon green.

## Micro-interactions

- All buttons: `hover-scale` + glow intensify.
- Cards: `hover:-translate-y-1` + border color shift to cyan.
- Section headings: fade-in on scroll (IntersectionObserver + `animate-fade-in`).
- Cursor-follow subtle spotlight on hero (radial gradient tracking mouse).

## Technical changes

Files touched (frontend only):
- `src/styles.css` — add new tokens (`--neon-green`, `--neon-cyan`, `--neon-magenta`, `--grid-color`), gradients, shadows, keyframes (grid-scroll, flicker, glow-pulse, border-spin), `@utility` classes (`.neon-text`, `.neon-border`, `.clip-esports`, `.scanlines`, `.grid-floor`).
- `src/routes/__root.tsx` — add Google Fonts `<link>` for Orbitron + Rajdhani + Space Grotesk.
- Hero component — rebuild with grid floor bg, glow orbs, glitch headline, new CTA styles.
- Nav, Assets, Pricing, Contact sections — apply neon borders, glass cards, hover states, section reveal animations.
- No business logic, no route changes, no new packages.

## Out of scope

- Payment integration, Telegram real links (placeholders stay until you share them).
- New pages or backend.

Ready to build on approval.
