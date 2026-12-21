# MedihubX — marketing website

Multi-page marketing and inquiry website for **MedihubX** (Medihubx Private Limited, CIN U86100PN2026PTC260375, Pune), a medical supply-chain company that connects medical product manufacturers, distributors and supply partners with clinics, hospitals, pharmacies and other healthcare buyers.

The site is for information and business inquiries only. It has **no checkout, no prices, no stock levels**, and it never presents demo content as live data.

> ## ⚠️ Before launch: required review
>
> 1. **Privacy policy and Terms of use** (`src/content/legal.ts`) are *structural drafts only*. They are not legal advice and do not describe MedihubX's real practices. Have them written or reviewed by a qualified legal adviser for every jurisdiction MedihubX operates in, then set `approved: true` and `lastUpdated`.
> 2. **Product categories and claims per region.** Confirm with MedihubX's regulatory/compliance adviser which categories (especially medicines) may be marketed publicly in each operating region. Configure `src/config/categories.ts` and `operatingRegions` in `src/config/site.ts`.
> 3. **All copy** in `src/content/pages.ts` is neutral copy for review. Items flagged `needsConfirmation: true` describe capabilities MedihubX must confirm.
> 4. **Director messages** in `src/content/leadership.ts` are drafts. Each director must approve their own message (then set `messageApproved: true`).
> 5. **Email and phone** in `src/config/site.ts` are intentionally empty. The office address is configured; confirm whether it is also the registered office.
> 6. **Inquiry delivery**: configure `INQUIRY_WEBHOOK_URL` and send a real test inquiry end-to-end.
> 7. Set `NEXT_PUBLIC_SHOW_EDITORIAL_NOTES=false` and `ALLOW_INDEXING=true` only after the above is done.

---

## Tech stack (and why)

The repository was empty, so the stack was chosen for maintainability and a small dependency footprint:

| Choice | Reason |
| --- | --- |
| **Next.js 16 (App Router) + React 19** | Static pre-rendering for fast, SEO-friendly marketing pages; built-in metadata, sitemap, robots, OG-image and route-handler support; ISR for CMS content. |
| **TypeScript (strict)** | Typed content models (`Product`, `Article`, `Partner`) shared by every data source. |
| **Plain CSS with design tokens** (`src/app/globals.css`) | No CSS framework dependency; one file defines the whole design system. |
| **`next/font`** (Public Sans) | Self-hosted at build time, no runtime requests to Google. |

Runtime dependencies: `next`, `react`, `react-dom`, `server-only`. Nothing else.

## Getting started

Requirements: **Node.js ≥ 20.9**.

```bash
npm install
cp .env.example .env.local   # optional — the site runs in demo mode without it
npm run dev                  # http://localhost:3000
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | Generates route types, then `tsc --noEmit` |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run check` | Lint + typecheck + build |

## Configuration

### Environment variables

See `.env.example` for the full annotated list. None are required for local demo mode.

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical URLs, sitemap, Open Graph. **Set in production.** |
| `ALLOW_INDEXING` | `false` | When not `true`, `robots.txt` disallows everything and pages send `noindex`. |
| `NEXT_PUBLIC_SHOW_EDITORIAL_NOTES` | `true` | Shows on-page "Editable content" / "Needs confirmation" labels. |
| `CONTENT_SOURCE` | `demo` | `demo` = bundled sample data; `api` = your CMS/API. |
| `CONTENT_API_URL` | — | Base URL of the content API (required when `CONTENT_SOURCE=api`). |
| `CONTENT_API_TOKEN` | — | Optional bearer token for the content API. |
| `CONTENT_REVALIDATE_SECONDS` | `300` | How often API content is refreshed (ISR). |
| `CONTENT_IMAGE_HOSTS` | — | Comma-separated hostnames allowed for remote images (CMS/CDN). |
| `INQUIRY_WEBHOOK_URL` | — | Where inquiries are forwarded. Empty = demo mode. |
| `INQUIRY_WEBHOOK_SECRET` | — | Optional; signs the payload (`X-MedihubX-Signature`, HMAC-SHA256 hex). |

`NEXT_PUBLIC_*` values and the indexing/editorial flags are read at **build time** for statically rendered pages — rebuild after changing them.

### Where company content lives

| File | Contains |
| --- | --- |
| `src/config/site.ts` | Brand name, tagline, legal name, **statutory details (CIN, incorporation, RoC)**, **office address + map query**, contact channels, social links, operating regions, navigation |
| `src/content/leadership.ts` | Directors, designations, photos and their (draft) messages |
| `src/config/categories.ts` | Product categories (enable/disable, regional-review flag) and Media hub categories |
| `src/content/pages.ts` | All page copy: home, about (incl. values), solutions, partners, contact |
| `src/content/legal.ts` | Privacy and Terms page structure (drafts) |
| `src/data/demo/*` | Demo products, placeholder articles, and (empty) partners — **demo only** |

Empty contact fields and social links are simply not rendered — the site never shows a made-up phone number, email or address.

## Connecting a CMS or API

All pages read content through `src/lib/content/index.ts` (`getProducts`, `getProductBySlug`, `getArticles`, `getArticleBySlug`, `getPartners`). Pages never import demo data directly, so switching sources requires no page changes.

1. Expose three JSON endpoints (any headless CMS, a small backend, or a serverless function):

   ```
   GET {CONTENT_API_URL}/products   -> Product[]   (or { "data": Product[] })
   GET {CONTENT_API_URL}/articles   -> Article[]
   GET {CONTENT_API_URL}/partners   -> Partner[]
   ```

   Shapes are defined in `src/lib/types.ts`:

   ```ts
   Product { id, slug, name, category /* category slug */, description,
             manufacturer?, productCode?, images: { src, alt }[], published? }
   Article { id, slug, title, excerpt, body /* paragraphs separated by blank lines */,
             category, author?, publishedAt? /* ISO date, only if real */, image?, published? }
   Partner { id, name, description, logo?, website?, verified /* must be true to display */ }
   ```

2. Set `CONTENT_SOURCE=api`, `CONTENT_API_URL`, optionally `CONTENT_API_TOKEN` and `CONTENT_IMAGE_HOSTS`, and rebuild.

3. If your CMS uses a different shape, adapt `src/lib/content/api-client.ts` (request/auth) or `src/lib/content/normalize.ts` (field mapping). Records missing required fields are dropped rather than rendered broken; `published: false` records are hidden; partners are shown only when `verified: true`.

Notes:
- The catalog never shows prices, stock or availability. If you later add such fields, only display them when they come from a real, live system.
- Content refreshes every `CONTENT_REVALIDATE_SECONDS`. Fetches are tagged `content:products` / `content:articles` / `content:partners` if you want to add on-demand revalidation via a CMS webhook.
- If the API is unreachable, the catalog and media pages show an error state with a retry button; detail pages that weren't pre-built are rendered on demand.

## Inquiry forms

The contact page (`/contact`) and partner page (`/partners`) share one accessible form (`src/components/InquiryForm.tsx`) with fields for name, organization, work email, phone (optional), inquiry type, product/category of interest, message and a privacy consent checkbox. Validation rules (`src/lib/inquiry.ts`) run identically in the browser and on the server.

- Product pages link to `/contact?type=quote&interest=<product name (code)>`, pre-filling the form.
- **Demo mode (no `INQUIRY_WEBHOOK_URL`)**: the form shows a "Demo mode — inquiries are not being sent" notice. A valid submission displays "Your inquiry was not sent" and keeps the entries; nothing is discarded silently and success is never faked. The API route also returns `503 { mode: "demo" }`.
- **Live mode**: `POST /api/inquiry` (`src/app/api/inquiry/route.ts`) validates, drops honeypot submissions, and forwards JSON to the webhook:

  ```json
  {
    "submittedAt": "2026-01-01T00:00:00.000Z",
    "source": "medihubx-website",
    "inquiry": { "name": "", "organization": "", "email": "", "phone": null,
                 "inquiryType": "quote", "inquiryTypeLabel": "Request a quote",
                 "interest": null, "message": "", "consent": true }
  }
  ```

  Point it at a CRM, helpdesk, email-sending function or automation tool (Zapier, Make, n8n…). Success is shown only if the webhook responds 2xx. The route stores and logs no personal data.

Recommended before launch: add rate limiting / bot protection at your host or in the webhook, and confirm who receives inquiries and how quickly they are answered.

## Pages

| Route | Notes |
| --- | --- |
| `/` | Hero, categories, services, inquiry process, partner invitation, CTAs |
| `/about` | Purpose and editable values |
| `/solutions` | Services for buyers and supply partners; unconfirmed capabilities flagged |
| `/products` | Search + category filters (URL-synced, e.g. `?category=consumables&q=gloves`), empty state |
| `/products/[slug]` | Breadcrumbs, only fields present in data, inquiry button, related items |
| `/partners` | Partner audiences, verified partners (none by default), partner inquiry form |
| `/media`, `/media/[slug]` | Article listing by category and article detail with share links and Article JSON-LD |
| `/contact` | Inquiry / quote form |
| `/privacy`, `/terms` | Draft legal structures (noindex until approved) |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | Generated |

A **Careers** page was intentionally not created: no recruitment information was supplied. Add one only with real roles.

## Placeholder content MedihubX must replace

- [ ] Contact email / phone / business hours and social links — `src/config/site.ts`
- [ ] Director messages (drafts), designations and photos — `src/content/leadership.ts` (photos go in `public/team/`)
- [ ] Decide whether to show share capital on the About page — `company.showShareCapital` in `src/config/site.ts`
- [ ] All page copy and company values — `src/content/pages.ts`
- [ ] Capabilities marked `needsConfirmation` (distribution coordination, ongoing supply)
- [ ] Product categories enabled per region — `src/config/categories.ts`, `operatingRegions`
- [ ] Demo products (10 "Sample …" entries) → connect real catalog
- [ ] Placeholder articles (3) → connect real editorial content or remove
- [ ] Privacy policy and Terms of use — legal review required
- [x] Logo — official artwork from `logo/Final Logo.pdf` (see "Brand assets" below)
- [ ] Image placeholders — supplied automatically by product/article `images`; no stock clinical imagery is used
- [ ] Default social image `src/app/opengraph-image.tsx` (optional: replace with a designed asset)

## Brand assets

The official logo (`logo/Final Logo.pdf`) is converted into web assets in `public/brand/`:

| File | Use |
| --- | --- |
| `logo-mark.svg` | Symbol only, vector with real gradients (header, hero, favicon via `src/app/icon.svg`) |
| `logo-wordmark.svg` | "MedihubX" lettering, exact outlines from the PDF |
| `logo-mark-512.png`, `logo-full-1200.png` | Raster renders for structured data and the social sharing image |
| `src/app/apple-icon.png` | iOS home-screen icon |

The site palette follows the logo: brand teal `#52a6b2`, lime `#cbd334` and slate `#565655`. These are used for graphics; a deeper teal (`#1d6f78`) is used for text and buttons so they meet WCAG AA contrast. If the logo changes, re-export it from the source file (ideally SVG from the designer) and replace these files.

## Office map

The Contact and About pages embed a Google Map of the office (`mapQuery` in `src/config/site.ts`), with "Get directions" and "Open in Google Maps" links. No API key is needed. Loading the map sends visitor data to Google, so the privacy policy draft includes a note about it.

## Deployment

Any Node.js host that supports Next.js works (Vercel, Netlify, AWS Amplify, a container running `npm start`, etc.).

1. Set environment variables in the host (at minimum `NEXT_PUBLIC_SITE_URL`; plus content and inquiry settings when ready).
2. Build with `npm run build`; start with `npm start` (or let the platform do it).
3. A purely static export (`output: "export"`) is **not** used, because the inquiry route handler and ISR content refresh need a server. If you must host statically, move inquiry handling to an external endpoint and rebuild on content changes.
4. Security headers are set in `next.config.ts`. Add a Content-Security-Policy suited to your analytics/CMS hosts if needed.
5. Only after the launch review: `ALLOW_INDEXING=true`, `NEXT_PUBLIC_SHOW_EDITORIAL_NOTES=false`, rebuild.

## Accessibility and quality

- Semantic landmarks, skip link, visible focus indicators, `aria-current` navigation, keyboard-operable mobile menu (Escape closes).
- Form: labelled fields, `aria-invalid` + `aria-describedby` errors, focusable error summary with links to fields, live status messages.
- Colour pairs meet WCAG 2.1 AA; reduced-motion respected.
- Loading skeletons and error boundaries on data-driven routes; 404 page.
