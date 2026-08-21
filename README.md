# Pacific Junk Hauling — Website

Production website for Pacific Junk Hauling, a junk removal business serving
Mission Viejo and South Orange County, CA.

Built with **React + Vite + plain CSS (CSS Modules)** — same stack/pattern as
the Howard's Junk Removal reference project, re-themed and re-written for
this brand.

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Structure

- `src/data/business.js` — single source of truth for business info: name,
  phone, address, service area, services, pricing, reviews, FAQs, etc. Edit
  this file to update content across the whole site.
- `src/components/` — one folder per section (Hero, TrustBar, HowItWorks,
  Services, Pricing, WhyChooseUs, BeforeAfter, Reviews, About, ServiceAreas,
  FAQ, FinalCTA, Header, Footer, MobileCallBar).
- `src/pages/Home.jsx` — composes all homepage sections in order.
- `src/pages/GetEstimate/GetEstimate.jsx` — the dedicated `/get-estimate`
  3-step lead wizard (location qualifier → junk type → contact info).
- `src/styles/tokens.css` — global design tokens (color, type, spacing,
  buttons) derived from the logo's ocean-wave/sunset palette.
- `public/` — logo, `robots.txt`, `sitemap.xml`.

## Design tokens

Palette pulled from the logo (deep ocean wave + sunset sky):

| Token | Hex | Use |
|---|---|---|
| `--navy` | `#0A2540` | Headlines, dark backgrounds |
| `--deep-blue` | `#0E4C7C` | Primary brand blue |
| `--ocean` | `#1B7FBF` | Accents, links |
| `--foam` | `#EAF6FC` | Light section backgrounds |
| `--sunset` / `--sunset-deep` | `#F2994A` / `#E8622C` | CTAs, accents |
| `--sand` | `#FFF8F0` | Alternating section background |

Typography: **Archivo Black** (display headlines), **Oswald** (labels,
eyebrows, buttons), **Inter** (body copy).

## Routing

All site-wide CTAs route to `/get-estimate` via React Router `Link`. That
route renders a minimal header (logo + phone only) and hides the full
Header/Footer/MobileCallBar — this is handled in `App.jsx` via a route
check on `location.pathname`.

## Next steps / things to wire up

- Connect the `/get-estimate` form submit handler to a real lead-capture
  endpoint or CRM (currently just shows a success state).
- Swap the placeholder before/after tiles in `BeforeAfter` for real job
  photos.
- Add real customer review sourcing (Google Business Profile API or manual
  updates) in place of the seeded reviews in `business.js`.
- Replace the visual placeholder card in `Hero`/`About` with real photography
  once available.
