# Golf Box Website (Vite + React + Tailwind)

Multi-page, bilingual (EN / fr-CA), minimalist-luxury marketing site for **Golf Box**.

## Features
- Vite + React + TypeScript
- TailwindCSS
- React Router (multi-page)
- i18next (EN / fr-CA) with language switcher
- Luxury scroll-reveal animations (Framer Motion)
- Lightweight 3D hero (React Three Fiber + Drei) — performance-safe
- Currency toggle (CAD / USD)
- SEO: meta tags + Open Graph + robots.txt + sitemap generator
- Analytics placeholders: GA4 + Meta Pixel (via env vars)
- Contact form: defaults to `mailto:`; can POST to an endpoint if you set one

## Quick start
```bash
npm install
npm run dev
```

## Environment variables
Create `.env` (optional):

```bash
# Analytics (optional)
VITE_GA4_ID=G-XXXXXXXXXX
VITE_META_PIXEL_ID=1234567890

# Contact form (optional)
# If set, the contact form will POST JSON to this endpoint.
# If not set, it will open a mailto: to the configured recipient.
VITE_CONTACT_ENDPOINT=

# Currency conversion (optional)
# If set, USD prices will be derived from CAD * rate (e.g., 0.74)
VITE_CAD_TO_USD=0.74
```

## Contact recipient
Update `src/config/site.ts`:
- `contactEmail`

## Build
```bash
npm run build
npm run preview
```

## Generate sitemap
```bash
npm run sitemap
```

Set your production domain in `src/config/site.ts` (default: https://golf-box.ca).
