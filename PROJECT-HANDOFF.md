# MedihubX website — project handoff (read this first)

**Last updated:** 31 December 2026.

This file is the complete brief for continuing work on this website in a new session. Start a new session with:

> Read PROJECT-HANDOFF.md, README.md and AGENTS.md in D:\Prashant\medihubx, follow the rules in them, then do this: <your new request>

---

## 1. The company (verified facts only)

| Item | Value |
|---|---|
| Legal name | MEDIHUBX PRIVATE LIMITED (brand: **MedihubX**) |
| CIN | U86100PN2026PTC260375 (registration no. 260375) |
| Incorporated | 16 September 2026, Registrar of Companies Pune; private, non-government company |
| Share capital | ₹1,00,000 authorised and paid-up (stored but hidden: `showShareCapital` in `src/config/site.ts`) |
| Directors shown | Prashant Madhav Satpute, **Abhijeet Santosh Runwal** (shown instead of the MCA-listed Santosh Suganchand Runwal, at the owner's request), Abhijeet Kundanrao Jadhav, Kautuk Maruti Nilkar (in this order). **Nilesh Sambhaji Auti is hidden** at the owner's request (31 Dec 2026): entry commented out in `src/content/leadership.ts`, photo kept in `logo/nilesh-auti.webp` |
| Office | Office no. 509, 5th floor, A-Building, Gera Imperium Gateway, near Nashik Phata metro station, Kasarwadi, Pimpri-Chinchwad, Pune, Maharashtra 411034 |
| Email | info@medihubx.com |
| Phones | +91 70406 36354 (main), +91 94200 05362 (second) |
| WhatsApp | +91 94200 05362 |
| Domain | https://medihubx.com (www redirects to it) |
| Business | B2B pharmaceutical distribution and healthcare supply chain: medicines distribution, medical and surgical supplies, hospital and pharmacy procurement, warehouse and inventory management, delivery coordination, supported by MedihubX's own web application |
| Target markets (approved) | Maharashtra: Pune, Pimpri-Chinchwad, Ahilyanagar (Ahmednagar), Nashik, Dhule, Nandurbar, Jalgaon, Kolhapur, Satara, Sangli |
| Application modules confirmed | Hospital and pharmacy order management, warehouse management, medicine stock management, inventory coordination, product management, procurement coordination, delivery management. Still "to be confirmed": supplier coordination, operations dashboard |

**Still missing (do not invent):** drug licence numbers, GSTIN, Google Search Console / Bing / Google Analytics codes, business hours, social accounts, real team/office/warehouse photos.

---

## 2. Rules to keep following

- Never invent licences, certifications, GSTIN, customers, partners, statistics, prices, stock levels, delivery times, branches or warehouses. Supply to any location is "confirmed per inquiry".
- No checkout, cart, prices or "live stock". The site is for B2B enquiries only. No medical advice.
- Forms must never fake success. Without a configured endpoint they show "Demo mode".
- **Product catalog (owner's decisions, Jan 2027):** list products from all suppliers; never publish MRP or trade rates; label it for licensed trade buyers only; keep `/products` pages out of Google (noindex, not in the sitemap) until the drug licence is published and an adviser has checked it. No health claims. `Medihubx Shop/` holds confidential supplier price lists: it is git-ignored, never commit it.
- Placeholder articles stay labelled as samples. Privacy and Terms stay drafts until legal review.
- The website must look like a B2B pharmaceutical distribution company, not an IT company, hospital or online pharmacy.
- Photos: real, licensed (Unsplash License, CC0, CC BY/BY-SA with credit), no readable brand logos (blur or crop them), no AI-looking people presented as real, one unique photo per page slot. Record every photo in `SEO/IMAGE-ASSETS.md`. Never present stock people as MedihubX staff.
- Director messages are drafts until each director approves their own.
- Enquiry forms: Message is optional everywhere. "Get a Quote" pop-up requires only name, contact number, inquiry category and consent; the Contact/Partners forms also require organization, email and organization type. Rules live in `requiredFields()` (`src/lib/inquiry.ts`) and must match `hosting/hostinger/inquiry.php`.
- Keep company facts in `src/config/site.ts` and content in `src/content/`.
- After changes: run `npm run lint`, `npm run typecheck`, then `npm run build:hostinger`; check pages in the browser on desktop and mobile.
- Commit to git only when the owner says so. Commit message ends with the co-author line used in earlier commits.
- The owner writes short messages with typos; read for intent, ask only when a business fact is genuinely unknown.

---

## 3. Tech stack and where things live

- **Next.js 16 (App Router) + React 19 + TypeScript**, plain CSS in `src/app/globals.css`. Read `AGENTS.md` before writing Next.js code (this Next.js version has breaking changes; docs are in `node_modules/next/dist/docs/`).
- `src/config/site.ts`: company facts, contact numbers, WhatsApp, navigation, footer links, licences/GSTIN fields.
- `src/content/`: page copy (`pages.ts`), solutions (`solutions.ts`), FAQs (`faqs.ts`), leadership (`leadership.ts`), service areas (`locations.ts`, `location-data.ts`).
- `src/data/catalog/products.json`: the 1,770 catalog products (edit here to add, change or remove one). Categories are in `src/config/catalog.ts`; pack photos are `public/images/catalog/{id}.webp`, used when the product has `"image": true`.
- `src/data/demo/`: placeholder articles (clearly labelled).
- `src/components/`: shared UI. Key ones: `SiteHeader`, `SiteFooter`, `PageHeader` (photo banners with optional credit), `InquiryForm` (full and `compact` mode), `LeadDialog` (site-wide "Get a Quote" pop-up, open with `openLeadForm()`), `FloatingActions` (WhatsApp button, "Enquire Now" tab, mobile Call/WhatsApp/Enquire bar), `LeadershipShowcase`, `MaharashtraMap`.
- `src/lib/seo.ts` and `src/lib/structured-data.ts`: metadata and JSON-LD (Organization, WebSite, BreadcrumbList, FAQPage, Article).
- `public/images/` (page photos), `public/images/products/`, `public/images/areas/` (service-area photos), `public/team/` (director photos), `public/brand/` (logo files). Original logo PDF and director photos are in `logo/`.
- `hosting/hostinger/`: `inquiry.php` (saves a private backup of each enquiry, then emails it to info@medihubx.com, a Microsoft 365 mailbox) and `.htaccess`. The sending login and backups live on the server in `medihubx-private/`, next to `public_html`; template: `hosting/mail-config.example.php`.
- `SEO/`: audit, keyword research, Maharashtra SEO, competitor research, GEO/AEO strategy, content calendar, image inventory, production launch checklist.

---

## 4. Pages

Home, About (company details, directors, map), Leadership (`/leadership`, director portfolio), Solutions: Pharmaceutical Distribution, Medical & Surgical Supplies, Hospitals & Pharmacies, Warehouse & Inventory; Technology Platform; Products (trade catalog: search across all products, plus 19 category pages; no single-product pages); Supply Partners (partner form); Insights (placeholder articles, hidden from search); Contact (cards, map, form, WhatsApp); Service Areas hub + 8 city pages (Pune & Pimpri-Chinchwad, Ahilyanagar, Nashik, Dhule & Nandurbar, Jalgaon, Kolhapur, Satara, Sangli); Privacy Policy and Terms (drafts, noindex); 404; sitemap.xml, robots.txt, llms.txt.

---

## 5. Commands

```bash
npm install            # first time only
npm run dev            # local site at http://localhost:3000
npm run lint
npm run typecheck
npm run build:hostinger  # static build + zip at deploy/medihubx-hostinger.zip
```

Stop `npm run dev` before running `build:hostinger`, then start it again.

---

## 6. Deployment (Hostinger shared hosting)

1. Run `npm run build:hostinger`.
2. hPanel → File Manager → `public_html`: back up the current files, delete them, upload `deploy/medihubx-hostinger.zip`, extract it there.
3. Full steps and checks: `DEPLOY-HOSTINGER.md`. After launch: SSL on, mailbox info@medihubx.com exists, SPF/DKIM set, PHP 8.1+, send a test enquiry from the pop-up and the Contact page.

Nothing has been uploaded by Claude; the owner uploads the zip.

---

## 7. History (git commits)

| Commit | What |
|---|---|
| `8ad0efe` | First build (as "BX") |
| `4dbc3d9` | Rebrand to MedihubX: logo, company details, office map |
| `dc5e12c` | Repositioned as pharmaceutical distribution and supply chain (IT content removed) |
| `9c2249d` | Hostinger static deployment, interactive leadership section with director photos |
| `7b10302` | New header and footer, product photos, logo-colour backgrounds, second phone number |
| `bf14ca4` | Unique photo per page; SEO, GEO (AI search) and AEO (FAQs) work |
| `09fe530` | Maharashtra service-area pages and regional SEO |
| `58ff3be` | WhatsApp button, "Get a Quote" pop-up, mobile action bar, service-area photos |
| `bba19fc` | Optional enquiry message, simpler quick quote form |
| `bf42af2` | Google Tag Manager, Google Business Profile map |
| `5371d7e` | Instagram link, fifth director, `/leadership` page |
| `8f2945d` | Nilesh Auti's profile and photo hidden |
| (1 Jan 2027) | Product catalog by category with icons; enquiry form sends by SMTP and keeps a private backup |

Git remote: `origin` = https://github.com/medihubx/website.git (branch `main`).

---

## 8. Open items / next steps

1. Upload the latest zip to Hostinger and send a test enquiry.
2. Add drug licence numbers and GSTIN when issued (`company.drugLicences`, `company.gstin` in `src/config/site.ts`).
3. Add Google Search Console, Bing and GA4 codes (environment variables; see `SEO/PRODUCTION-LAUNCH-CHECKLIST.md`) and submit the sitemap.
4. Create a Google Business Profile for the Kasarwadi office, plus genuine IndiaMART / Justdial listings with identical details.
5. Confirm the brochure differences in `Medihubx Shop/TO-CONFIRM.md` with the suppliers; get photos for products without one; replace placeholder articles with approved articles.
6. Legal review of Privacy Policy and Terms; directors approve their messages; then hide editorial labels (`NEXT_PUBLIC_SHOW_EDITORIAL_NOTES=false`).
7. Replace stock photos with real MedihubX team, office and warehouse photos when available.
8. Confirm the last two application modules (supplier coordination, operations dashboard).
