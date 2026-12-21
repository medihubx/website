# SEO audit and implementation report

Date: 22 Dec 2026. Scope: the whole MedihubX site (Next.js 16, static export for Hostinger).
Production domain: https://medihubx.com (configured, **not yet live or verified** in any search tool).

## 1. What was audited

**34 URLs** were crawled on the local build:
- 14 main pages: home, about, solutions overview, 4 solution pages, technology, products, partners, insights, contact, privacy, terms
- 13 sample product pages
- 7 placeholder article pages

On each URL I checked the status code, title, meta description, canonical, robots directive, Open Graph and Twitter tags, H1 count, heading order, image alt text and structured data. I also checked redirects, the 404 page, `robots.txt` and `sitemap.xml`.

## 2. Issues found and fixed

| # | Issue found | Fix |
|---|---|---|
| 1 | Titles were generic ("About Us", "Products", "Insights") and didn't match how buyers search | Rewrote every title to its mapped keyword (SEO/KEYWORD-RESEARCH.md), kept them within about 60 characters, with no duplicates |
| 2 | Home meta description was 284 characters; others ran to 250 | All descriptions are now unique and 147–161 characters |
| 3 | H1s didn't use search terms (e.g. "Powering Smarter…", "Media and insights", "Product catalog") | H1s now name the service and, on the home page, the Pune location |
| 4 | **404 page** carried the home page's title, description and canonical URL (`/`) | 404 now has its own title, `noindex` and no canonical. The site-wide canonical was removed from the root layout. |
| 5 | **Sample products and placeholder articles were indexable and listed in the sitemap** (demo content in search) | They are now `noindex, follow` and left out of the sitemap. They become indexable automatically once real content is connected. |
| 6 | Draft privacy and terms pages were noindex but still listed in the sitemap | Listed only once `approved: true` |
| 7 | Many pages had no `og:image` or `twitter:image` (the page metadata replaced the default one) | Every page has a share image: the page photo where there is one, otherwise the brand card |
| 8 | `og:locale` was `en` and `<html lang="en">` | `en_IN` and `lang="en-IN"` |
| 9 | Organization data repeated on every page, with no `@id` | Moved to the home page with `@id`, `alternateName` and `knowsAbout`. WebSite links to it. |
| 10 | Insights page jumped from H1 to H3 | Added a section heading for the article list |
| 11 | No FAQ or answer content anywhere (no competitor has any either; see COMPETITOR-RESEARCH.md) | 33 FAQs over 7 pages, answer-first, from real searches, with CDSCO sources for regulatory points, plus FAQPage markup |
| 12 | robots.txt had a non-standard `Host:` line and no explicit AI-crawler policy | Explicit groups for search, AI search and AI training crawlers. `/api/` and `/inquiry.php` disallowed. `Host` removed. |
| 13 | No verification support for Search Console or Bing | `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` settings |
| 14 | No analytics or conversion tracking | Optional GA4 with consent banner (nothing loads before "Accept"), privacy-safe events and an automatic CSP update |
| 15 | No llms.txt | Generated `/llms.txt` (optional, no ranking effect claimed) |
| 16 | Several photos looked foreign or retail-focused on B2B pages | Four images supplied by MedihubX now sit in the solution-page overviews, and the replaced photos were deleted |
| 17 | The image inventory was inside `public/`, so it would have been published on the live site | Moved to SEO/IMAGE-ASSETS.md |

**Already in good shape** (kept as is):
- clean URLs and trailing-slash consistency between canonicals and the sitemap
- 301 redirects for old URLs
- one H1 per page
- alt text on every informative image
- `next/image` with explicit sizes
- self-hosted fonts
- breadcrumbs with BreadcrumbList
- no fake reviews, prices or stock

## 3. Pages optimised

Every main page was optimised: 12 indexable pages plus the 2 legal pages and the 404. Content rewritten:
- 12 titles, 12 meta descriptions and 9 H1s
- the home hero
- the About intro
- 7 new FAQ sections

Body copy on the solution pages was already specific and accurate, so it was kept, with keywords added where they read naturally. Nothing was keyword-stuffed.

## 4. Test results (run on 22 Dec 2026)

| Check | Result |
|---|---|
| `npm run lint` | Passed, 0 errors, 0 warnings |
| `npm run typecheck` | Passed |
| `npm run build:hostinger` | Passed: 295 files, zip 10.4 MB, all required pages present |
| Crawl of 34 URLs (dev server) | All 200, legacy URLs 308 (Node) / 301 (Hostinger), unknown URL 404. 0 duplicate titles, 0 duplicate descriptions, 1 H1 everywhere, 0 images without alt. |
| Production files | `robots.txt` has 4 groups and a sitemap line. `sitemap.xml` lists 12 URLs. `llms.txt` present. Home page `index, follow`; sample product `noindex, follow`. Canonical, `og:url` and sitemap URLs all match (with trailing slash). |
| Consent banner (test ID) | Banner shown, 0 requests to Google before a choice. "Decline" stores the choice and loads nothing. "Cookie settings" reopens the banner. "Accept" was not clicked, to avoid sending test data to Google. |
| Page speed (lab, desktop, production build served locally, Chrome) | LCP 0.21–0.41 s and CLS 0.000 on home, pharmaceutical distribution, contact and products. TTFB 15–21 ms (a local server, so no network delay). |

**Not measured:**
- **Real-network or mobile page speed, and INP.** The browser window couldn't be resized to phone width. Measure after launch with PageSpeed Insights (https://pagespeed.web.dev) and the Search Console Core Web Vitals report.
- **Lighthouse scores.** Lighthouse is not installed on this machine, so no scores are reported.
- **External links.** Only the CDSCO, PIB and llmstxt.org links in the FAQs and docs were opened, during research.
- **Structured-data validation.** Google's Rich Results Test needs a public URL. Run it after launch.

## 5. Remaining work

**Business information needed** (it can't be invented):
- Drug licence numbers (Forms 20B/21B) and GSTIN, once issued. They would strengthen trust and Organization markup.
- ~~Confirmed service area~~ Done 22 Dec 2026: ten Maharashtra focus markets approved; 8 location pages and a hub built (see MAHARASHTRA-SEO.md).
- ~~Application features~~ Done 22 Dec 2026: seven modules confirmed by MedihubX are now shown without the "To be confirmed" label. Supplier coordination and the operations dashboard remain "To be confirmed".
- Real product data (CMS/API) and approved articles.
- Real photos of the office, warehouse and team.
- Company profiles (LinkedIn, Google Business Profile) for `sameAs`.

**Owner actions after launch:** see PRODUCTION-LAUNCH-CHECKLIST.md: Search Console, Bing, GA4, sitemap submission, monitoring.

## 6. What this work does not promise

No ranking position, traffic level or AI citation is guaranteed. The work makes the site technically sound, clear about what MedihubX does, and useful for the questions its buyers and suppliers ask. Results depend on indexing, competition and the articles and signals added over time.
