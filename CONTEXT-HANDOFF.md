# Sequoia Security — Context Handoff (for the next Claude session)

> Read this top to bottom before doing anything. It captures what's built, what's
> pending, the reference site to match, the key decision awaiting the user, and all
> gotchas. Dates are absolute. Today's session left things mid-decision.

---

## 1. What this project is

Rebuild of **Sequoia Security** — a BC-owned, Kamloops-based security firm. The old
site (`../old_site_code/`) is a Paladin-Security clone with plagiarized blog posts and
a false "largest in Canada" claim. Full rebuild spec lives in
`../all_assets/Sequoia-Security-Rebuild-Specs/` (6 markdown docs: 01 UX plan,
02 animation spec, 03 image spec, 04 video spec, 05 SEO playbook, 06 scope).

**Active project:** `c:\Users\USER\Desktop\BACKup_file\seq_security\sequoia-web\`
(Next.js 16 / React 19 / `motion` (Framer Motion) 12 + `gsap` / Tailwind v4).
It was ~70% built when this work began (all routes, design system, content, basic
reveals). This session added an animation layer + 3 homepage look variants.

> ⚠️ `sequoia-web/AGENTS.md` warns this is **Next.js 16 with breaking changes** vs.
> training data. Skim `node_modules/next/dist/docs/` before changing app code.
> Next 16 gotchas already hit: `priority` is deprecated → use `preload` /
> `fetchPriority="high"`; custom `quality` needs `images.qualities` config so use
> default quality.

---

## 2. What's been done THIS session

### Assets
- Copied all 42 harvested images from `../IMAGES/_ORGANIZED/public/images/` into
  `public/images/`. Removed the non-web `images-manifest.json` + hero `_master.png`.
- Fixed `layout.tsx` OG ref to `og-default-1200x630.jpg`.
- Fixed image extension mismatches: 4 industries + 3 blog headers are `.png` on disk
  but were referenced as `.webp` in `src/content/industries.ts` and `src/content/blog.ts`
  → corrected to `.png`. (If you see 400s from `/_next/image`, it's an extension/path
  mismatch like this, OR a cold-start optimizer race — warm the page once.)

### New shared motion primitives (`src/components/motion/`)
- `KineticText.tsx` — line-mask headline reveal (`translateY(108%)`→0, staggered) +
  `KineticDrift` (scroll-scrubbed horizontal drift).
- `Marquee.tsx` — seamless auto-scroll band, pauses offscreen, `sepClassName` prop.
- `ParallaxCanopy.tsx` — GSAP ScrollTrigger scrub on the 3 canopy PNGs; lg + no-reduced-
  motion only; anchored to lower band so it frames, not blankets, the hero.
- `IntroWipe.tsx` — first-load clip-wipe, once per session (sessionStorage).
- `src/lib/useReducedMotionSafe.ts` — **IMPORTANT**: gates the reduced-motion flag
  behind mount to avoid React #418 hydration mismatch. Any component that branches its
  DOM on reduced motion MUST use this, not raw `useReducedMotion`. Already applied to
  `Reveal`/`RevealGroup`/`RevealItem`, `KineticText`, `Marquee`, `app/template.tsx`.

### Three homepage look variants (the user is choosing between these)
- **A · "Evergreen Kinetic"** at `/` — locked brand (dark evergreen + ember, Fraunces/
  Hanken/Geist Mono), cinematic patrol poster hero + parallax canopy, line-mask
  headline, marquee band, photo bento (`ServiceCard` + `PHOTO_SLUGS` whitelist), photo
  industry rail, route transitions. Files: `src/app/page.tsx`,
  `src/components/home/HomeHero.tsx`, `ui/ServiceCard.tsx`, `ui/IndustryRail.tsx`.
- **B · "Mono Watch"** at `/preview/mono` — literal kinetic-mono: near-black/bone + red,
  Anton + Space Grotesk. Self-contained route. Files: `src/app/preview/mono/{layout,page}.tsx`.
- **C · "Hybrid"** at `/preview/hybrid` — evergreen base + cinematic photos + **Anton**
  caps headlines + kinetic service list; **ember primary, red reserved as a rare
  live/alert jolt** (the pulsing `LiveDot`). Per user's choices (dual accent + Anton).
  Files: `src/app/preview/hybrid/{layout,page}.tsx`.
- A temporary 3-way **`LookSwitch`** (`src/components/ui/LookSwitch.tsx`, pinned
  bottom-center) toggles A/B/C. `src/components/ui/PreviewGate.tsx` hides global
  nav/footer on `/preview/*`.

### Verified this session
- `npm run build` clean (47 routes). Playwright captures of all 3 looks desktop+mobile:
  zero console errors. Mobile responsiveness audit (360/390px, 11 routes): **no
  horizontal overflow, no console errors anywhere.** Fixed small tap targets in
  `Footer.tsx` (links → ≥36px) and `Breadcrumbs.tsx` (→33px). Reduced-motion verified.

---

## 3. THE REFERENCE SITE (what the user wants to match) ⭐

`C:\Rhidoys_workspace\sequoiarentals` — the user's **real** Sequoia *rentals* site.
Single-page **React + Vite + `motion`**. Files were git-deleted from the working tree
but exist in HEAD; the user restored them (if gone again: `git restore .` in that repo,
or read via `git show HEAD:<path>`). Remote: github.com/rakib-imtiaz/sequoiarentals.

The user's complaint: **"none of the [security] versions has any sort of animations"** —
they want the security site to have the rentals site's animation richness, on **all
pages**, and they **don't like the dark theme** (want a light/dark **toggle**, light
preferred). They also said the **phone version looks awful** (mobile polish needed).

**The rentals site is warm EDITORIAL, light-dominant:** cream/bone backgrounds
alternating with `ink` (#0E1813) dark sections, **copper** (#B5683B) accent, Fraunces
serif display (`display-xl`, opsz 144), Geist body, JetBrains-mono numerals.

**Its animation library** (replicate this — code is in `src/index.css` + components):
- *Ambient/perpetual (CSS keyframes in index.css):* `kenBurnsHero` (hero video),
  `mazdaKenBurns` (img), `softPulse`, `statusDotPulse` + `statusRing` (pulsing live
  dots), `auroraDrift` (wandering radial glow), `waterlineFlow` (animated SVG wave under
  images), `compassSpin`, `bestValuePulse`, `ctaShimmer` (gleam sweep), `marquee`,
  `turoTickerScroll`, `turoScribbleDrift`, `.grain` (SVG noise overlay), `.img-hover`
  (scale 1.06 on hover), `.duotone`.
- *Scroll/interaction (motion/react):* `MaskReveal`/`MaskLine` (line-mask, in
  `components/MaskReveal.jsx`), reveal-on-scroll, `whileInView` staggers, parallax via
  `useScroll`+`useTransform`, **`layoutId` shared-element** transitions (animated nav/tab
  underlines, moving "best value" pill, selected add-on fill), `whileTap`, View
  Transitions API (`BookingPackagePicker`), **vanilla-tilt** 3D + **Zdog** compass
  (`LakeSpread3D`), **Leaflet** map (`KamloopsMap`), `CountUp`, `CycleStat` (cycling
  stat), `Ticker`/`TuroTicker` (marquees), `ConciergeAccordion`, `ScrollIndicator`.
- Key components to study: `src/App.jsx` (1491 lines — section structure + most motion),
  `src/components/*`, `src/index.css` (all keyframes + tokens), `src/data.js` (content),
  `tailwind.config.js` (palette/fonts).

---

## 4. PENDING DECISION (blocked on user — ask again next session) ⛔

I posed an `AskUserQuestion` (user interrupted before answering) with two questions.
**Re-ask these before building**, because they determine everything:

**Q1 — Direction (how to deliver rich animations + all pages):**
- (Recommended) **Converge on ONE production look**: adapt the rentals site's exact
  design system + animation library to the Security content, build ALL pages with it,
  add light/dark toggle (light default), retire A/B/C previews.
- Enrich the **Hybrid (C)** look with the full animation library + build all its pages.
- Build all pages for all 3 looks (most work; user ships one anyway — discouraged).

**Q2 — Default theme:** Light default + dark toggle (recommended; they dislike dark) /
Dark default / System preference.

My read of the user's intent: they essentially want the **rentals site's look & motion**
applied to Security — i.e., Q1 option 1 + light default. But CONFIRM, don't assume.

---

## 5. Outstanding work (after the decision)

1. **Theme system**: add light/dark CSS-variable themes to `globals.css` + a persisted
   toggle (localStorage, `class="dark"` on `<html>` or `data-theme`). Note: current
   design system is dark-only (tokens in `globals.css` `@theme`). Light theme needs
   light surface/text/border token values and every component checked.
2. **Animation enrichment**: port the rentals animation library (section 3) into reusable
   components/CSS so motion is "all over" every page — not just the home hero.
3. **Build out ALL pages** with the chosen look + animations: services overview + 11
   service details, industries overview + 8 details, company (why/team/standard/careers),
   service-area, contact, blog index + posts, legal, FAQ. (Routes already exist and
   render; they need the look + rich motion applied + images wired.)
4. **Mobile polish** ("phone looks awful") — beyond the structural audit (which passed),
   the user finds it visually unpolished; tighten hero type scale, spacing, section
   rhythm on small screens for the chosen look.
5. Remove temporary bits once a look is chosen: `LookSwitch.tsx`, `PreviewGate.tsx`,
   `src/app/preview/*`.

---

## 6. Known constraints / gotchas

- **No em-dashes in copy** (user: content must read clean, not AI-generated). Use periods/commas.
- **Contact form** = existing `/api/quote` + Resend. Don't change its network behavior
  without asking. (Earlier projects kept forms as no-network stubs — confirm intent.)
- **NAP placeholders** in `src/content/site.ts` are `TODO:client` (phone 1-877-000-0000,
  licence #, postal). Do not publish until confirmed. Never fabricate licence/insurance/
  testimonials.
- **7 technology service portraits don't exist** (only guards/mobile-patrol/loss-
  prevention/event have photos). `ServiceCard` falls back to CSS art via `PHOTO_SLUGS`.
  Generation prompts for missing images: `../IMAGES/_ORGANIZED/TO-GENERATE.md`.
- Reduced-motion: always use `useReducedMotionSafe` for DOM-branching (see §2).

---

## 7. How to run / verify

```sh
cd "c:/Users/USER/Desktop/BACKup_file/seq_security/sequoia-web"
npm run build          # must stay clean (currently 47 routes)
PORT=4400 npm run start # prod server; or `npm run dev`
# Looks: http://localhost:4400/  ·  /preview/mono  ·  /preview/hybrid
```
Playwright lives in `../../MARKETING WEBSITE MOCKS/lakesideecosports/node_modules/playwright`
(import via a `file://` URL on Windows; the cjs default export means
`const chromium = pw.chromium ?? pw.default?.chromium`). Kill the port between rebuilds:
`powershell Get-NetTCPConnection -LocalPort 4400 -State Listen | %{ Stop-Process -Id $_.OwningProcess -Force }`.

---

## 8. Auto-memory
A project memory already exists at
`C:\Users\USER\.claude\projects\c--Users-USER-Desktop-BACKup-file-seq-security\memory\sequoia-web-look-variants.md`
(indexed in `MEMORY.md`). Update it as the direction is decided.
