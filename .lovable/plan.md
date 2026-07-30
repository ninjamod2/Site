## Goal
"NINJA VIP STORE" title ka font ab admin panel se select ho — aur wo choice sabhi visitors ko dikhe (sirf apne browser me nahi).

## Changes

**1. Font list shared karo** (`src/lib/store-data.ts`)
- `LOGO_FONTS` array (Wallpoet, Black Ops One, Audiowide, Bungee Inline, Rubik Mono One, Faster One, Monoton) ko yahan move karo taaki home page aur admin dono use karein.
- Settings me naya key `logo_font` add karo, default = Wallpoet.

**2. Admin panel — Settings tab** (`src/routes/admin.tsx`)
- "Title Font" section: har font ka button uske apne font me render hoga (live preview), selected wala highlight.
- Save karte hi ye value database ke site settings me chali jaati hai (baaki settings ke saath same Save flow).

**3. Home page** (`src/routes/index.tsx`)
- Public font picker buttons hata do (ab wo admin ka kaam hai).
- Title ka font database setting `logo_font` se aayega; localStorage wali logic hata di jayegi.

## Note
Koi database schema change nahi chahiye — `site_settings` table me bas ek nayi row (`logo_font`) jud jayegi.
