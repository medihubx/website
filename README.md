# MedihubX — corporate website

Production-ready, multi-page corporate website for **MedihubX** (Medihubx Private Limited, CIN U86100PN2026PTC260375, Pune, India): a **pharmaceutical distribution and healthcare supply-chain company**. MedihubX connects pharmaceutical manufacturers, suppliers, distributors and warehouses with pharmacies, hospitals and healthcare institutions. It works in four areas:

- **Pharmaceutical Distribution**: medicine sourcing, distribution coordination, pharmacy supply, wholesale procurement, supplier coordination and institutional supply.
- **Medical & Surgical Supplies**: medical, surgical and hospital consumables, healthcare equipment where offered, and institutional procurement support.
- **Hospital & Pharmacy Solutions**: the request → confirmation → warehouse → supply workflow for healthcare buyers.
- **Warehouse & Inventory Management**: stock records, inventory monitoring, order allocation, stock movement and replenishment coordination.

MedihubX's own **web-based application** supports these operations (orders, stock, warehouse, procurement, delivery coordination). The site presents it as an operational enabler, not a software product. Earlier IT-services content (infrastructure, cloud, software development and similar) has been removed.

The site is for information and business inquiries only. It has **no checkout, no prices and no stock levels**, and it never presents demo content as live data.

> ## ⚠️ Before launch: required review
>
> 1. **Privacy Policy and Terms and Conditions** (`src/content/legal.ts`) are *structural drafts only*. They are not legal advice and do not describe MedihubX's real practices. Have them written or reviewed by a qualified legal adviser, then set `approved: true` and `lastUpdated`. Until then both pages are labelled "Draft" and are not indexed.
> 2. **Regulated activities.** Medicine sourcing, distribution coordination and healthcare equipment are flagged `needsConfirmation` in `src/content/solutions.ts`. Confirm the drug licences and other authorisations MedihubX holds, and confirm which product categories may be marketed in each region (`src/config/categories.ts`, `operatingRegions` in `src/config/site.ts`).
> 3. **All copy** in `src/content/pages.ts` and `src/content/solutions.ts` reflects the business description supplied by the company. Review it, and remove any service MedihubX does not offer. The **mission and vision** were reworded for the new positioning and need the directors' approval.
> 3a. **Technology platform claims.** Every module in `platformModules` (`src/content/solutions.ts`) has `status: "to-confirm"` and is labelled "To be confirmed" on the site. Warehouse capabilities such as real-time inventory, batch and expiry tracking, FEFO, barcode scanning and automated replenishment are labelled "Proposed capability". These labels show even in production. Check each one against the live application, then set its status to `"confirmed"`. The interface on the Technology page is an **original illustration**, labelled as such. Replace it only with real, approved screenshots that contain no confidential data.
> 4. **Director messages** in `src/content/leadership.ts` are drafts. Each director must approve their own message, then set `messageApproved: true`.
> 5. **Contact details** (`info@medihubx.com`, `+91 70406 36354`, Pune office) are set in `src/config/site.ts`. Confirm that the inbox and phone are monitored.
> 6. **Inquiry delivery:** configure `INQUIRY_WEBHOOK_URL` and send a real test inquiry from start to finish.
> 7. **Stock photography** (`SEO/IMAGE-ASSETS.md`) is generic. Replace it with MedihubX's own photos where possible.
> 8. Only after all of the above, set `NEXT_PUBLIC_SHOW_EDITORIAL_NOTES=false` and `ALLOW_INDEXING=true`, and rebuild.

---

## Tech stack

| Choice | Reason |
| --- | --- |
| **Next.js 16 (App Router) + React 19** | Static pre-rendering for fast, SEO-friendly pages; built-in metadata, sitemap, robots, OG image, redirects and route handlers; ISR for CMS content. |
| **TypeScript (strict)** | Typed content models (`Product`, `Article`, `Partner`, `SolutionService`) shared by every data source. |
| **Plain CSS with design tokens** (`src/app/globals.css`) | No CSS framework dependency. One file defines the whole design system (colours, type scale, spacing, radii, shadows, breakpoints, components). |
| **`next/font`** (Plus Jakarta Sans) | Self-hosted at build time, with no runtime requests to Google. |
| **`next/image`** | Responsive AVIF/WebP, lazy loading, and no layout shift. |

Runtime dependencies: `next`, `react`, `react-dom`, `server-only`. There are no others.

## Getting started

Requirements: **Node.js ≥ 20.9**.

```bash
npm install
cp .env.example .env.local   # optional; without it the site runs in demo mode
npm run dev                  # http://localhost:3000
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run lint` | ESLint (Next.js core-web-vitals and TypeScript rules) |
| `npm run typecheck` | Generates route types, then runs `tsc --noEmit` |
| `npm run build` | Production build |
| `npm start` | Serves the production build |
| `npm run check` | Lint, type check and build |
| `npm run build:hostinger` | Static build for Hostinger: writes `out/` and **`deploy/medihubx-hostinger.zip`** (see [DEPLOY-HOSTINGER.md](DEPLOY-HOSTINGER.md)) |

## Folder structure

```
src/
  app/                      Routes (App Router)
    page.tsx                Home
    about/                  About Us
    services/               Services overview
    solutions/              Solutions overview
    solutions/[slug]/       The 4 solution pages (generated from src/content/solutions.ts)
    service-areas/          Maharashtra hub + [city] pages (generated from src/content/location-data.ts)
    technology/             Technology Platform
    products/ [slug]/       Catalog and product detail (+ loading/error states)
    partners/               Supply Partners (+ partner inquiry form)
    insights/ [slug]/       Media & Insights listing and article detail
    contact/                Contact Us / inquiry form / map
    privacy-policy/  terms-and-conditions/
    api/inquiry/            Inquiry route for Node hosting (route.node.ts → webhook)
    sitemap.ts robots.ts opengraph-image.tsx icon.svg
  components/               Reusable UI (header, footer, cards, form, banners…)
  config/                   site.ts (company facts, nav), categories.ts, env
  content/                  Editable copy: pages, solutions, leadership, legal
  data/demo/                Demo products and placeholder articles (demo only)
  lib/                      Types, content services, inquiry model, SEO helpers
public/
  brand/                    Logo assets
  images/                   Optimised photos + ASSETS.md (sources and licences)
docs/RESEARCH.md            Design research notes and limitations
logo/                       Original logo artwork (PDF)
```

## Configuration

### Environment variables

See `.env.example` for the full annotated list. None are required for local demo mode.

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical URLs, sitemap and Open Graph. **Set this in production.** |
| `NEXT_PUBLIC_COMPANY_NAME` | `MedihubX` | Optional override of the brand name |
| `NEXT_PUBLIC_COMPANY_EMAIL` | `info@medihubx.com` | Optional override of the public email |
| `NEXT_PUBLIC_COMPANY_PHONE` | `+91 70406 36354` | Optional override of the main phone number |
| `NEXT_PUBLIC_COMPANY_PHONE_2` | `+91 94200 05362` | Optional override of the second phone number |
| `NEXT_PUBLIC_COMPANY_WHATSAPP` | `+91 94200 05362` | WhatsApp click-to-chat number: floating button, mobile action bar, "Get a Quote" pop-up, footer and Contact page |
| `ALLOW_INDEXING` | `false` | When not `true`, `robots.txt` disallows everything and pages send `noindex`. |
| `GOOGLE_SITE_VERIFICATION` | — | Google Search Console HTML-tag token (only the `content` value). |
| `BING_SITE_VERIFICATION` | — | Bing Webmaster Tools `msvalidate.01` token. |
| `NEXT_PUBLIC_GTM_ID` | `GTM-PVZDP7NH` | Google Tag Manager container. Loads after "Accept" in the consent banner. Set another `GTM-…` ID to change it, or `off` to disable. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | — | Google Analytics 4 ID (`G-…`), loaded directly after "Accept". Leave empty if GA4 is already a tag inside GTM, so events are not counted twice. |
| `NEXT_PUBLIC_SHOW_EDITORIAL_NOTES` | `true` | Shows the on-page "Draft" and "Needs confirmation" labels. |
| `CONTENT_SOURCE` | `demo` | `demo` = bundled sample data; `api` = your CMS/API. |
| `CONTENT_API_URL` | — | Base URL of the content API (required when `CONTENT_SOURCE=api`). Server-only. |
| `CONTENT_API_TOKEN` | — | Optional bearer token for the content API. **Server-only secret.** |
| `CONTENT_REVALIDATE_SECONDS` | `300` | How often API content is refreshed (ISR). |
| `CONTENT_IMAGE_HOSTS` | — | Comma-separated hostnames allowed for remote images (also added to the CSP). |
| `INQUIRY_WEBHOOK_URL` | — | Where inquiries are forwarded. If empty, the form runs in demo mode. **Server-only.** |
| `INQUIRY_WEBHOOK_SECRET` | — | Optional. Signs the payload with HMAC-SHA256 (`X-MedihubX-Signature` header). **Server-only secret.** |
| `NEXT_PUBLIC_INQUIRY_ENDPOINT` | — | Static hosting: URL the form posts to instead of `/api/inquiry` (Hostinger build: `/inquiry.php`). Setting it turns off demo mode. |
| `STATIC_EXPORT` | — | `true` builds a static site into `out/` (set automatically by `npm run build:hostinger`). |

Secrets are never exposed through `NEXT_PUBLIC_*` variables. `NEXT_PUBLIC_*` values and the indexing/editorial flags are read at **build time**, so rebuild after changing them. The structured office address is edited in `src/config/site.ts`, not set through an environment variable.

### Where company content lives

| File | Contains |
| --- | --- |
| `src/config/site.ts` | Brand name, tagline, legal name, **statutory details (CIN, incorporation date, RoC)**, **office address and map query**, contact channels, social links, operating regions, navigation, header CTA, footer links |
| `src/content/solutions.ts` | The 4 solution areas (header, overview, services, workflow, technology support, capabilities, CTA), supply-chain ecosystem and flows, platform modules with confirmation status |
| `src/content/pages.ts` | Page copy: home, about (mission, vision, philosophy, values), solution page intros, services, partners, contact |
| `src/content/leadership.ts` | Directors, designations, photos (`public/team/`) and their (draft) messages; shown in the interactive Leadership section (`LeadershipShowcase`) |
| `src/config/categories.ts` | Product categories (enable/disable, regional-review flag) and Insights categories |
| `src/content/legal.ts` | Privacy and Terms structure (drafts) |
| `src/data/demo/*` | Demo products, placeholder articles and (empty) partners. **Demo only.** |

Empty contact fields and social links are not rendered, so the site never shows a made-up phone number, email or address.

## Connecting a CMS or API

Typed integration services for products, articles and partners live in `src/lib/content/`. All pages read content through `src/lib/content/index.ts` (`getProducts`, `getProductBySlug`, `getArticles`, `getArticleBySlug`, `getPartners`). Pages never import demo data directly, so switching sources requires no page changes.

1. Expose three JSON endpoints (any headless CMS, a small backend, or a serverless function):

   ```
   GET {CONTENT_API_URL}/products   -> Product[]   (or { "data": Product[] })
   GET {CONTENT_API_URL}/articles   -> Article[]
   GET {CONTENT_API_URL}/partners   -> Partner[]
   ```

   Shapes are defined in `src/lib/types.ts`:

   ```ts
   Product { id, slug, name, category /* category slug */, description,
             manufacturer?, productCode?, images: { src, alt }[],
             status? /* "active" | "draft" | "archived" — listing status, NOT stock */, published? }
   Article { id, slug, title, excerpt, body /* paragraphs separated by blank lines */,
             category, author?, publishedAt? /* ISO date, only if real */, image?, published? }
   Partner { id, name, description, logo?, website?, verified /* must be true to display */ }
   ```

2. Set `CONTENT_SOURCE=api`, `CONTENT_API_URL`, optionally `CONTENT_API_TOKEN` and `CONTENT_IMAGE_HOSTS`, and rebuild.

3. If your CMS uses a different shape, adapt `src/lib/content/api-client.ts` (request/auth) or `src/lib/content/normalize.ts` (field mapping). Records missing required fields are dropped rather than rendered broken; `published: false` and non-`active` `status` records are hidden; partners are shown only when `verified: true`.

Notes:
- The catalog never shows prices, stock or availability. If you later add such fields, only display them when they come from a real, live system.
- Content refreshes every `CONTENT_REVALIDATE_SECONDS`. Fetches are tagged `content:products` / `content:articles` / `content:partners` if you want to add on-demand revalidation via a CMS webhook.
- If the API is unreachable, the catalog and Insights pages show an error state with a retry button; detail pages that weren't pre-built are rendered on demand.

## Inquiry forms

The Contact page (`/contact`) and Supply Partners page (`/partners`) share one accessible form (`src/components/InquiryForm.tsx`). Its fields are full name, organization name, business email, contact number (optional), **organization type**, **inquiry category**, product or service of interest (optional), message (optional), and a privacy consent checkbox. Required fields are set per form in `requiredFields()` in `src/lib/inquiry.ts`, and mirrored in `hosting/hostinger/inquiry.php`. The validation rules in `src/lib/inquiry.ts` run identically in the browser and on the server.

- **Quick enquiry pop-up ("Get a Quote"):** `src/components/LeadDialog.tsx`, opened from the header button, the mobile menu, the "Enquire Now" tab on the right edge and the mobile action bar. It uses the same form in a compact layout (sent as `formType: "quick"`): only **full name, contact number, inquiry category and consent** are required; organization, email, organization type and message are optional. No "interest" field and posts to the same endpoint, so leads arrive in the same inbox. Any client component can open it with `openLeadForm({ source: "…" })`.
- **WhatsApp:** `src/components/FloatingActions.tsx` shows a floating WhatsApp button and "Enquire Now" tab on desktop and a Call / WhatsApp / Enquire bar on phones. Chats open `https://wa.me/919420005362` with a short greeting; change the number with `NEXT_PUBLIC_COMPANY_WHATSAPP` or in `src/config/site.ts`.
- **Organization types:** Hospital, Pharmacy, Healthcare institution, Pharmaceutical distributor, Manufacturer/supplier, Other.
- **Inquiry categories:** Pharmaceutical supply, Medical supplies, Hospital procurement, Pharmacy supply, Warehouse/inventory solutions, Technology platform, Supply partnership, General inquiry.
- **Where it posts:** `NEXT_PUBLIC_INQUIRY_ENDPOINT` if set (Hostinger: `/inquiry.php`, which emails `info@medihubx.com`; see [DEPLOY-HOSTINGER.md](DEPLOY-HOSTINGER.md)), otherwise the Node route `/api/inquiry`.
- **Pre-filling:** product pages link to `/contact?type=<category for the product>&interest=<product name (code)>`. Service "Inquire" buttons link to `/contact?type=<category>&interest=<service>`. `?org=hospital|pharmacy|healthcare-institution|distributor|manufacturer-supplier|other` pre-selects the organization type.
- **Demo mode (neither `INQUIRY_WEBHOOK_URL` nor `NEXT_PUBLIC_INQUIRY_ENDPOINT` set):** the form shows a "Demo mode — inquiries are not being sent" notice. A valid submission shows "Your inquiry was not sent" and keeps the entries. Nothing is discarded silently and success is never faked. The API route returns `503 { mode: "demo" }`.
- **Live mode (Node hosting):** `POST /api/inquiry` validates the input, applies spam checks, and forwards JSON to the webhook:

  ```json
  {
    "submittedAt": "2026-01-01T00:00:00.000Z",
    "source": "medihubx-website",
    "inquiry": { "name": "", "organization": "", "email": "", "phone": null,
                 "organizationType": "pharmacy", "organizationTypeLabel": "Pharmacy",
                 "inquiryType": "pharmacy-supply", "inquiryTypeLabel": "Pharmacy supply",
                 "interest": null, "message": "", "consent": true }
  }
  ```

  Point it at a CRM, helpdesk, email-sending function or automation tool (Zapier, Make, n8n…). Success is shown only if the webhook responds with a 2xx status. The route neither stores nor logs personal data.
- **Spam protection:** a hidden honeypot field and a minimum fill time (2.5 s) are built in. `verifySpamProtection()` in `src/app/api/inquiry/route.node.ts` (and the top of `hosting/hostinger/inquiry.php`) is the integration point for a CAPTCHA (Cloudflare Turnstile, hCaptcha, reCAPTCHA): add the widget to the form, send its token, verify it there with a server-side secret, and add the provider to the CSP in `next.config.ts`. Add **rate limiting** at your host, CDN or WAF.

## Pages

| Route | Notes |
| --- | --- |
| `/` | Hero (3 CTAs), supply-chain ecosystem diagram, 4 core areas, technology-enabled supply chain (with an illustrative interface), "How our supply chain works" flow, Why work with us (6), partnership CTA |
| `/about` | Who we are, focus (distribution, supply-chain approach, pharmacies & hospitals, operational technology), mission, vision, approach, values, technology approach, directors, company details, office map |
| `/solutions` | Overview of the 4 solution areas |
| `/solutions/pharmaceutical-distribution` | 6 services with images, regulatory note, categories |
| `/solutions/medical-supplies` | 5 supply categories with images, product-information note, categories |
| `/solutions/hospitals-pharmacies` | 6-step order workflow, who we support, how the application supports the workflow |
| `/solutions/warehouse-inventory` | 8 warehouse and inventory functions, technology support, proposed and configurable capabilities |
| `/technology` | Technology Platform: positioning (not SaaS), 6-stage workflow with application support, 9 modules with status labels, illustrative interface |
| `/products` | Search and category filters (URL-synced, e.g. `?category=hospital-supplies&q=linen`), empty state. Categories: pharmaceutical medicines, surgical products, medical consumables, hospital supplies, healthcare equipment |
| `/products/[slug]` | Breadcrumbs, only fields present in the data, inquiry button that carries the product, related products |
| `/partners` | Partner audiences, collaboration opportunities, 4-step supplier process, verified partners (none by default), partner inquiry form |
| `/insights`, `/insights/[slug]` | Category filter (`?category=`), article detail with share links, Article JSON-LD and related articles |
| `/contact` | Contact cards, inquiry form, Google Map, links to service areas |
| `/service-areas` | Maharashtra hub: schematic map, Western and North Maharashtra groups, how buyers outside Pune are served, FAQ |
| `/service-areas/[city]` | 8 location pages generated from `src/content/location-data.ts`: Pune & Pimpri-Chinchwad, Ahilyanagar (Ahmednagar), Nashik, Dhule & Nandurbar, Jalgaon, Kolhapur, Satara, Sangli (& Miraj). Each has its own copy, sourced local facts and FAQs |
| `/privacy-policy`, `/terms-and-conditions` | Draft legal structures (noindex until approved) |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | Generated |

Old URLs redirect permanently (308): `/services` → `/solutions`, `/solutions/healthcare` → `/solutions/pharmaceutical-distribution`, `/solutions/technology` → `/technology`, `/media/*` → `/insights/*`, `/privacy` → `/privacy-policy`, `/terms` → `/terms-and-conditions`.

A **Careers** page was intentionally not created, because no recruitment information was supplied.

## Design system

- **Palette:** deep navy `#0b2341` (dark bands, footer), healthcare blue `#1559a8` (buttons, links), teal `#0d7480` (eyebrows, accents), white and light neutrals (`#f7f9fc`, `#eef3f9`), and charcoal-navy text `#13203a`. The logo colours (teal `#52a6b2`, lime `#cbd334`) are used for graphics and small accents only. All text pairs meet WCAG 2.1 AA.
- **Type:** Plus Jakarta Sans, with a fluid scale (`--step--1` … `--step-5`).
- **Tokens:** spacing `--space-1…9`, `--radius`/`--radius-lg`, `--shadow`/`--shadow-lg`, container 1280px. Breakpoints are 640, 900/960, 1100 and 1200px (desktop navigation).
- **Components:** buttons (`btn--primary`, `--on-dark`, `--link`, `--lg`), cards (`card--link`, `--icon`, `--media`, `--flat`), photo banners (`PageHeader`), solution features, timeline, form controls, chips, breadcrumbs, notices and badges.
- Research notes behind the layout: `docs/RESEARCH.md`.

## Brand assets

The official logo (`logo/Final Logo.pdf`) is converted into web assets in `public/brand/`:

| File | Use |
| --- | --- |
| `logo-mark.svg` | Symbol only, vector with real gradients (header, favicon via `src/app/icon.svg`) |
| `logo-wordmark.svg` | "MedihubX" lettering, exact outlines from the PDF |
| `logo-mark-512.png`, `logo-full-1200.png` | Raster renders for structured data and the social sharing image |
| `src/app/apple-icon.png` | iOS home-screen icon |

## Images

The page photos (Unsplash, plus four AI-generated images supplied by MedihubX) and 2 original pattern SVGs are stored locally in `public/images/`. They are never hotlinked. **`SEO/IMAGE-ASSETS.md`** is the asset inventory, listing each file's source URL, what it shows, where it is used, and the licence (Unsplash License). The photos were resized to 2000 px WebP, and `next/image` serves responsive AVIF/WebP with lazy loading (hero and banner images load eagerly). Informative images have descriptive alt text. Background photos are decorative (`alt=""`).

## Office map

The Contact and About pages embed a Google Map of the office (`mapQuery` in `src/config/site.ts`), with "Get directions" and "Open in Google Maps" links. No API key is needed. Loading the map sends visitor data to Google, so the privacy policy draft includes a note about it.

## SEO

The full SEO, GEO and AEO documentation is in the **`SEO/`** folder:

| File | Contents |
|---|---|
| `SEO/SEO-AUDIT.md` | What was audited, what was fixed, test results, remaining work |
| `SEO/KEYWORD-RESEARCH.md` | India keyword research and the keyword-to-page map used on the site |
| `SEO/COMPETITOR-RESEARCH.md` | Competitor observations and content gaps |
| `SEO/GEO-AEO-STRATEGY.md` | AI search / answer engines, structured data, crawler policy, llms.txt |
| `SEO/CONTENT-STRATEGY.md` | Page purposes, editorial standards, 30-article calendar |
| `SEO/IMAGE-ASSETS.md` | Every image, its source, licence and placement |
| `SEO/PRODUCTION-LAUNCH-CHECKLIST.md` | Search Console, Bing, Analytics and launch steps |
| `SEO/MAHARASHTRA-SEO.md` | Regional SEO: what was built for the ten Maharashtra focus markets and why |
| `SEO/MAHARASHTRA-KEYWORDS.md`, `SEO/MAHARASHTRA-CITY-FACTS.md` | City keyword research and sourced local facts behind the location pages |

In the code:
- Unique title, description, canonical URL, Open Graph and Twitter/X metadata on every page (`pageMetadata()` in `src/lib/seo.ts`). Every page has a share image; pages without their own use the generated brand card.
- Sample products and placeholder articles are `noindex` and left out of the sitemap until real content is connected.
- Structured data: Organization and WebSite on the home page (`src/lib/structured-data.ts`), BreadcrumbList on inner pages, FAQPage matching the visible FAQs, Article on article pages. No Product, review or rating markup.
- FAQ sections on the home, solution, technology, partner and service-area pages (`src/content/faqs.ts`, city FAQs in `src/content/location-data.ts`).
- Regional SEO: `/service-areas` and 8 city pages, linked from the header, footer, home, solution and contact pages. Organization `areaServed` lists Maharashtra and the focus-market cities. City pages never claim local premises or delivery times.
- `sitemap.xml`, `robots.txt` (explicit search, AI-search and AI-training crawler groups), `llms.txt`, a 404 page with `noindex`, and `lang="en-IN"`.
- Search Console and Bing verification tags from environment variables, and optional Google Analytics 4 that loads only after visitor consent.
- Indexing stays off until `ALLOW_INDEXING=true`.

## Security

- Security headers in `next.config.ts`: Content-Security-Policy (self-hosted scripts, styles and fonts; frames limited to the site itself and Google Maps), HSTS (production), `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, and `Permissions-Policy`.
- Secrets live only in server-side environment variables. Inputs are validated on the server, React escapes all output, and JSON-LD is serialised with `<` escaped.
- External links use `rel="noopener noreferrer"`. There are no third-party scripts.
- Not included (needs your infrastructure): rate limiting, WAF and CAPTCHA (see "Inquiry forms").

## Deployment

### Hostinger (chosen host): static site + PHP form

```bash
npm run build:hostinger
```

Upload `deploy/medihubx-hostinger.zip` and extract it into `public_html`. **Step-by-step instructions, Hostinger settings and post-launch checks: [DEPLOY-HOSTINGER.md](DEPLOY-HOSTINGER.md).**

- Production settings (domain `https://medihubx.com`, indexing on, editorial labels on, form → `/inquiry.php`) are set in `scripts/build-hostinger.mjs`.
- `hosting/hostinger/.htaccess` handles HTTPS and `www` redirects, the old-URL redirects, the 404 page, security headers (CSP, HSTS…), caching and compression. Keep it in step with `next.config.ts`.
- `hosting/hostinger/inquiry.php` validates and emails inquiries (honeypot, fill-time check, same-origin check, 5 per 10 minutes per IP).
- Images are served as the pre-optimised WebP files; CMS content (if connected) is fetched at build time, so rebuild and re-upload to publish changes.

### Node.js hosting (alternative)

On a Node host (Vercel, Netlify, a VPS running `npm start`), run `npm ci && npm run build && npm start` with `NEXT_PUBLIC_SITE_URL` set. The form then uses `/api/inquiry` with `INQUIRY_WEBHOOK_URL`, images are resized on the fly, and CMS content refreshes automatically. Redirects and security headers come from `next.config.ts`.

## Production launch checklist

- [ ] Legal review of Privacy Policy and Terms and Conditions → `approved: true`
- [ ] Licences and authorisations confirmed for regulated healthcare activities; `needsConfirmation` flags resolved
- [ ] Drug licence numbers and GSTIN added to `company.drugLicences` / `company.gstin` in `src/config/site.ts` once issued (they then appear on the About page and in structured data)
- [ ] Each technology platform module and warehouse capability checked against the live application; statuses updated
- [ ] Mission and vision wording approved by the directors
- [ ] Product categories reviewed per operating region
- [ ] Page and service copy approved; services MedihubX does not offer removed
- [ ] Director messages approved (`messageApproved: true`); director list matches the current MCA register (Abhijeet Santosh Runwal is shown in place of Santosh Suganchand Runwal)
- [x] Director photos added (`public/team/`, originals in `logo/`)
- [ ] Business hours and official social links added (`src/config/site.ts`), if any
- [ ] Real catalog connected (`CONTENT_SOURCE=api`), or demo products removed
- [ ] Placeholder articles replaced with approved content, or removed
- [ ] `INQUIRY_WEBHOOK_URL` (and secret) configured; real test inquiry received; rate limiting/CAPTCHA in place
- [ ] Own photography replacing stock where possible (`SEO/IMAGE-ASSETS.md`)
- [ ] `NEXT_PUBLIC_SITE_URL` set to the production domain
- [ ] `NEXT_PUBLIC_SHOW_EDITORIAL_NOTES=false`, `ALLOW_INDEXING=true`, rebuild
- [ ] Final check on desktop and mobile; submit the sitemap to search engines

## Accessibility and quality

- Semantic landmarks, a skip link, visible focus indicators and `aria-current` navigation. Dropdown menus are disclosure buttons (keyboard and click; Escape closes them and returns focus). The mobile menu is keyboard-operable. There is a back-to-top control.
- Form: labelled fields, `aria-invalid` + `aria-describedby` errors, a focusable error summary that links to each field, and live status messages.
- Colour pairs meet WCAG 2.1 AA, and reduced-motion preferences are respected.
- Data-driven routes have loading skeletons, error boundaries and empty states.
