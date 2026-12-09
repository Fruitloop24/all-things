# All Things Flooring & Tile

Website for All Things Flooring & Tile in Eastman, GA: cabinets first, then builds and remodels, custom work, floors and tile. Astro (static) + Preact islands + Tailwind CSS 4, deployed on Cloudflare Pages with a Cloudflare Worker backend for the room visualizer.

## Tech Stack

- **Frontend:** Astro 6 (pure static output — no adapter), Preact islands for interactivity, Tailwind CSS 4 (via `@tailwindcss/vite`)
- **SEO/PWA:** `astro-seo`, `@astrojs/sitemap`, `@vite-pwa/astro` (autoUpdate), JSON-LD `HomeAndConstructionBusiness` schema
- **Backend:** Cloudflare Worker (`worker/src/index.js`) — single `/generate` POST endpoint, wide-open CORS
- **AI:** Gemini 2.5 Flash (primary) with OpenAI GPT-Image-1 fallback for room visualization
- **Storage:** Cloudflare R2 bucket `cerul-social-media` (paths: `all-thing/uploads/`, `all-thing/downloads/`)
- **Deploy:** Cloudflare Pages (frontend, `astro build` → `dist/`), `cd worker && wrangler deploy` (worker)

## Project Structure

```
src/
  config.ts                      # Single source of truth: content, photos (PHOTOS), CTAs, reviews, cabinets, pricing
  layouts/Base.astro             # SEO, OG, geo meta, PWA manifest link, Header + slot + Footer + MobileNav
  components/
    Header.astro / Footer.astro / MobileNav.astro   # nav from CONFIG.nav / footer.links / mobileNav
    SchemaLocalBusiness.astro    # JSON-LD HomeAndConstructionBusiness (services from CONFIG.seo, no opening hours)
    FAQ.astro                    # FAQ list + FAQPage JSON-LD
    Suppliers.astro              # Supplier logo bar (landing + /book)
    PhotoGrid.astro              # Masonry grid of real job photos
    EstimateCta.astro            # "Set up an estimate" closing block
    PageBanner.astro             # Full-bleed photo banner + H1 + intro (/cabinets, /custom, /build)
    planner/
      kit.tsx                    # shared: Chips, Slider, PlannerCard (result box + send + call), money helpers, sendToBook
      prefill.ts                 # sessionStorage key: planner summary -> /book message
      CabinetPlanner.tsx         # island: cabinets ballpark (/cabinets)
      ShowerPlanner.tsx          # island: tile shower ballpark (/showers), held at pricing.floor
      SimplePlanner.tsx          # island: ballpark planner from RangePricing, kind="custom" | "build"
    Studio.tsx                   # island: room visualizer + flooring cost calculator (/studio)
    BookingForm.tsx              # island: /book quick-connect form (Cerul-backed)
    StylePicker.tsx              # island: /styles. Real sample-door photo with hardware drawn over it in SVG; sticky tab switch + action bar
  pages/
    index.astro                  # Hero gallery (word synced to panel), pick-where-to-start cards, reviews, suppliers, app, FAQ, CTA
    cabinets.astro               # Banner, intro, Cabinet Planner, gallery by room, page FAQ
    showers.astro                # Banner, intro, Shower Planner, real shower photos, page FAQ
    build.astro                  # Banner, intro, build planner, new builds, barndominium kits, remodels, porch review, page FAQ
    custom.astro                 # Banner, intro, custom planner, barrel table, other one-off work, page FAQ
    book.astro                   # Set up an estimate (BookingForm) + supplier bar
    studio.astro                 # "Flooring & Design" (URL stays /studio): visualizer + flooring calculator
    styles.astro                 # "Styles & Samples" (/styles): cabinet door/color/hardware picker + flooring tiles, no prices
    about.astro
public/_redirects                # /newsletter /community /partners /resources -> / (301), pages removed 2026-11
worker/                          # Room visualizer worker. Do not touch from site work.
```

## Key Architecture Decisions

- **Config-driven:** Everything flows from `src/config.ts` — business info, CTAs, nav, pricing, testimonials, suppliers, team, studio worker URL. Edit config, not components.
- **Static output, no CF adapter:** `astro build` emits a plain `dist/` of HTML + assets. No `@astrojs/cloudflare` adapter — adding it splits output and breaks CF Pages routing.
- **Interactivity via islands only:** Preact islands: `Studio.tsx`, `planner/CabinetPlanner.tsx`, `planner/SimplePlanner.tsx`, `BookingForm.tsx`. Landing hero gallery, review carousel and mobile menu are vanilla `<script>` blocks. The hero is one timeline: `show()` sets the panel and its `data-word` together.
- **Photos:** real job photos only, on R2 at `https://social.cerul.org/all-thing/site-images/work/<name>.webp` (bucket `cerul-social-media`, prefix `all-thing/site-images/`). Listed once in `PHOTOS` in config with alt + pixel size. No stock, no generated images, with one exception: `PHOTOS.barndoExample` is an owner-approved example image (alt text says "Example"; owner chose no caption). Swap it when a real photo comes. No during/after pairs (owner found them confusing); the `before-*` photos are not used.
- **/styles is the one page with supplier photos (owner decision 2026-11-30).** Cabinet lines, door and kitchen photos and the standard-features list come from the Suncrest Supply Nuvelle catalog (13 lines, 4 door styles); flooring room scenes come from Southern Wholesale Flooring. Files live in `public/style-photos/` (not R2) and are kept out of the PWA precache (`globIgnores` in `astro.config.ts`). Everything is rows in `CONFIG.styles`: delete a row to drop a line or a floor. No prices on the page. "See samples in store" sends the picks to /book with the first line `In-store sample visit request`; "Get a ballpark" goes to the planner on /cabinets or the calculator on /studio. Hardware is drawn, not a product list.
- **Sale band (2026-11-30):** `CONFIG.sale` drives a band under the header on every page (`SaleBanner.astro`, in `Base.astro`) and a line in the top phone strip. December 2026: up to 20% off kitchen cabinets, up to 20% off flooring orders of $1,500 or more (Ron's terms, by text). `active: false` ends it; both pieces also hide themselves in the browser after `until`. Do not change the terms without Ron.
- **Phones (2026-11-30):** the header is shorter below `md` (strip `h-8`, bar `h-14`, `main` `pt-22`), the bottom nav is Home / Flooring / Cabinets / Samples / Estimate (no Call: the number is in the top strip), and on `/styles` the header scrolls away on phones (`unpinHeaderMobile` on `Base`) so the tab switch and preview can pin at the top.
- **Shop visits are by appointment (owner, 2026-11-30; replaces the old "showroom is closed" rule).** Ron and Jayme are at the shop mornings and evenings, before and after work; nobody mans it during the day. People set up a visit through the site and meet them there. "In store" and "see samples at the shop" copy is fine. Still no store hours and no "walk in" or "stop by any time" copy (pages, FAQ, JSON-LD, manifest), because a daytime visitor finds a locked door.
- **Copy rules:** no em-dashes, never "AI" in customer-facing copy, reviews in `testimonials` are real Google reviews, verbatim. No invented prices, towns or counts.
- **Ballpark planners (funnel, not quotes):** all three section pages have one. The goal is a call or a form, so each loads with a default picked and a number already showing, a few chips and one slider, and ONE result box: the ballpark, one line saying what it covers, one disclaimer, "Send this to Ron and Jayme" and "Or call". Keep ranges TIGHT (high is about 1.4x low); a wide range reads as no answer. Ranges are GENERAL typical prices, not Ron's list, marked so in config: `cabinets.pricing` (per ft of wall by grade + countertop per sq ft, rounds to $100), `build.planner.pricing` (per sq ft or flat, rounds to $500), `custom.planner.pricing` (flat / per ft / per sq ft, rounds to $100). Sized items carry their slider in `size`. Page FAQs quote the same numbers: change both together. The ballpark goes to /book marked "ballpark only".
- **Shower Planner (/showers, 2026-12-09):** three styles (standard, walk-in, curbless), each a starting price plus a rate per sq ft of shower floor; tile adds per sq ft; glass and extras are flat. Starting prices include tearing out the old shower (owner: always part of the job). The ballpark never shows under `pricing.floor` ($4,000 low, owner rule). There is no shower supplier on file, so the numbers are general 2026 ranges set on the generous side (owner: not the cheapest), waiting on Ron's feedback. The page FAQ quotes them: change both together. Phone bottom nav has six tabs since this page; drop or merge one if it reads crowded.
- **Page order on section pages:** banner, intro, planner, photo galleries, page FAQ (FAQPage JSON-LD via `FAQ.astro`), CTA. The FAQs carry the SEO now that /resources is gone.
- **Type system:** headings `font-heading` (Playfair Display), everything else the body face (Inter; `--font-sans` is set to Inter so unstyled elements never fall back). Scale: page H1 `text-3xl md:text-5xl`, section H2 `text-3xl md:text-4xl`, card titles (planners, booking form) `text-2xl md:text-3xl`, sub-group H3 `text-xl md:text-2xl`.
- **/book is a quick-connect, not a booking.** CTAs say "Set up an estimate", never "Book". Form fields: name required, phone OR email required, address / preferred day / time of day / message optional; no day = no `preferred_start_iso` in the request. Tap-to-call, text and email buttons sit at the top of /book. Ron or Jayme call or text to settle the time. The server decides `request_received` vs live slots; slot step reads "Times that could work". Island talks to Cerul's 2-endpoint backend at `hetzner.cerul.org` (contract in `docs/adding-booking.md`, do not change it from the site). Planners prefill the message via sessionStorage (`planner/prefill.ts`) or `?message=`.
- **Team name spelling:** it is Jayme (Fordham), not Jamie. Image file `jamie-hat.png` and key `photo: 'jamie'` keep the old spelling on purpose.
- **Worker AI pipeline:** Upload room + flooring images → R2 storage → Gemini analyzes both → Gemini edits room with new floor → saves to R2 → returns base64. Falls back to OpenAI if Gemini fails.
- **Worker security:** Origin allowlist (`allthingsflooringntile.com`, `www.` variant, `*.all-things.pages.dev` previews, localhost dev ports) enforced on `/generate`. `/health` is open. Rate limited to 10 req / 60s / IP via Cloudflare's native `[[unsafe.bindings]] type = "ratelimit"` binding.

## Commands

```bash
npm run dev          # Astro dev server (frontend)
npm run build        # Production build -> dist/
npm run preview      # Preview production build

cd worker && npx wrangler dev        # Worker local dev
cd worker && wrangler deploy         # Deploy worker
```

## Worker Secrets

The worker requires these secrets (set via `wrangler secret put`):
- `GEMINI_KEY` — Google Gemini API key
- `OPENAI_KEY` — OpenAI API key (fallback, optional but recommended)

## Coding Conventions

- `.astro` files for pages, layouts, and static components. Frontmatter is TypeScript.
- `.tsx` files for Preact islands. Imports come from `preact/hooks`, not `react`. `className` and `class` both accepted.
- All site content/copy lives in `src/config.ts`, not hardcoded in components.
- Tailwind CSS 4 utility classes (no separate config file — `@theme` block in `src/styles/global.css`).
- No runtime React — `tsconfig.json` aliases `react` and `react-dom` to `preact/compat` as a safety net.

## Current TODO

- [ ] `CONFIG.showers.pricing`: general ranges live; adjust on Ron's feedback.
- [ ] `CONFIG.cabinets.pricing`: general ranges live; swap in Ron's own numbers when he sends them.
- [ ] Real barndominium photo to replace `PHOTOS.barndoExample`.
- [ ] Expand `areaServed` / per-town landing pages (config-driven). See `docs/TODO.md`.
- [ ] GBP name collision (blocked): directory listings wait until the name is locked. See `docs/TODO.md`.
