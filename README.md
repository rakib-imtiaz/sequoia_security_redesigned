# Sequoia Security — Website

A complete, original rebuild of the Sequoia Security website (Kamloops, BC). Built
from scratch — nothing from the old Paladin-clone site is preserved. Honest, right-
sized to a real regional operator, and designed in the **"old-growth authority meets
operations-grade precision"** direction.

Spec sources live in `../all_assets/` (project context + 6 spec files).

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (design tokens in `src/app/globals.css` via `@theme`)
- **Motion** (Framer Motion) for scroll-reveal / UI / route transitions
- **GSAP** installed for future cinematic hero work (not yet wired)
- Self-hosted fonts via `next/font`: **Fraunces** (display), **Hanken Grotesk** (body), **Geist Mono** (labels)
- Forms → `/api/quote` route handler with **zod** validation + honeypot + rate limit, email via **Resend**

The Anthropic **frontend-design** skill is installed at `.agents/skills/frontend-design/`.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all pages prerender)
npm run lint
```

## Environment variables (production)

| Var | Purpose |
|---|---|
| `RESEND_API_KEY` | Enables quote/application emails. Without it, submissions are logged only (the form + thank-you flow still work). |
| `QUOTE_NOTIFY_EMAIL` | Where quote/application notifications are sent (defaults to `site.email`). |

## Architecture

- **Content is data-driven** — edit `src/content/*` and routes/nav/sitemap update automatically:
  - `site.ts` — NAP + business data (single source of truth for footer/contact/schema)
  - `services.ts` — 11 services in two families (protective = ember, technology = mint)
  - `industries.ts` — 8 industries
  - `blog.ts`, `faqs.ts`, `pillars.tsx`, `nav.ts`
- `src/components/ui` — Nav, Footer, Hero, Button, cards, forms, Accordion, etc.
- `src/components/motion` — `Reveal`, `CountUp` (all honor `prefers-reduced-motion`)
- `src/components/schema` — JSON-LD builders (LocalBusiness/Organization/Service/FAQPage/BreadcrumbList/Article)
- Design accents: **ember `#D8A24A`** for company/guarding, **mint `#00E5B0`** for technology pages.

## ⚠️ Before launch — client data needed

Search the codebase for `TODO:client` (mostly in `src/content/site.ts`). Confirm/replace:

- Real **phone**, **email**, **domain**, **postal code**, **hours**
- **BC Security Services Act licence #** and **insurance/bonding** (shown on `/legal/licensing`, footer, team)
- True **service-area** communities (Toronto/Vancouver/Victoria were clone artifacts — already removed)
- Real **team** names/roles/bios (`src/app/company/team/page.tsx` has flagged placeholders)
- No testimonials are fabricated — the home page uses an honest "How we work" section instead. Add real ones only when provided.
- Have the **legal pages** (`/legal/*`) reviewed by the owner/counsel.

## Imagery

Visual atmosphere is currently **CSS/SVG-composed** (the `Atmosphere`, `CoveragePing`,
gradient/grain layers) so the site looks finished without photos. Cinematic photos are a
separate track per `../all_assets/.../03-Image-Generation-Spec.md`: drop the named files
into `public/images/{hero,services,industries,about,blog,brand,...}` and they slot in.
Image paths are already referenced in `services.ts` / `industries.ts` / `blog.ts`.
The OG image slot is `public/images/brand/og-default-wide.jpg`.

## SEO

Per-page `metadata` + canonicals, dynamic `sitemap.xml` / `robots.txt`, `public/llms.txt`,
and the full JSON-LD set. Targets: one `<h1>` per page, semantic landmarks, WCAG 2.2 AA
focus rings + contrast, and reduced-motion support throughout.
