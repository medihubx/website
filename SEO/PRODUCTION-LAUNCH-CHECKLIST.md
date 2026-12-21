# Production launch checklist (SEO, search tools and analytics)

Work through this list before and just after the site goes live at https://medihubx.com. Nothing here has been done on the live site yet: the domain, Search Console, Bing Webmaster Tools and Google Analytics have **not** been set up or verified.

## 1. Before you build

- [ ] **Content approval:**
  - [ ] Directors approve their messages, mission and vision.
  - [ ] Every "Needs confirmation", "To be confirmed" and "Proposed capability" label is confirmed or removed in `src/content/`.
- [ ] **Licences:** decide what to say about drug licences (Forms 20B/21B) once they are issued. Add the numbers to the About page only when they are verified.
- [ ] **Legal pages:** a lawyer reviews the privacy policy and terms. Set `approved: true` in `src/content/legal.ts` (this also adds them to the sitemap). The privacy policy must mention Google Analytics if you turn it on.
- [ ] **Environment** (`.env.local` or the shell running `npm run build:hostinger`):
  - [ ] `NEXT_PUBLIC_SITE_URL=https://medihubx.com`
  - [ ] `ALLOW_INDEXING=true`
  - [ ] `GOOGLE_SITE_VERIFICATION=<token from Search Console>`, optional (see §3)
  - [ ] `BING_SITE_VERIFICATION=<token from Bing Webmaster Tools>`, optional (see §4)
  - [ ] `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`, optional (see §5)
  - [ ] `NEXT_PUBLIC_SHOW_EDITORIAL_NOTES=false` once all content is approved
- [ ] Run `npm run build:hostinger` and upload the zip (see DEPLOY-HOSTINGER.md).

## 2. Domain and basics (after upload)

- [ ] `https://medihubx.com/` loads over HTTPS and `http://` and `www.` redirect to it.
- [ ] `https://medihubx.com/robots.txt` shows the crawler groups and the `Sitemap:` line, **not** `Disallow: /` for everyone.
- [ ] `https://medihubx.com/sitemap.xml` lists the 12 main pages. Sample products and placeholder articles are deliberately not listed.
- [ ] `https://medihubx.com/llms.txt` loads.
- [ ] A random URL (e.g. `/test-404`) shows the "Page not found" page with HTTP status 404.
- [ ] View the page source of the home page: `<meta name="robots" content="index, follow">`, a canonical link, and the Organization JSON-LD are present.
- [ ] Test the contact form end to end. The email should arrive at info@medihubx.com.

## 3. Google Search Console

1. Go to https://search.google.com/search-console and click **Add property**.
2. Choose the property type:
   - **Domain** (`medihubx.com`) covers http/https and all subdomains. It is verified with a DNS TXT record: add the record in Hostinger hPanel → Domains → DNS / Nameservers, then click **Verify** (DNS can take up to a day).
   - **URL prefix** (`https://medihubx.com/`) can be verified with the **HTML tag**. Copy only the `content` value into `GOOGLE_SITE_VERIFICATION`, rebuild, upload, then click **Verify**. Keep the tag afterwards, because Google re-checks it.
3. **Sitemaps** → submit `sitemap.xml`.
4. **URL Inspection:** inspect the home page and one solution page, then click **Request indexing**.
5. **Settings:** check that the site is included in "Search generative AI features", if you want to appear in AI Overviews / AI Mode.
6. **Ongoing monitoring:**
   - **Performance:** queries, impressions, clicks and average position. Filter by page to see which keywords each page gets.
   - **Pages (Indexing):** why any page is "Crawled – not indexed" or "Excluded". Sample products are expected to be excluded as "noindex".
   - **Core Web Vitals:** shows data once Chrome users visit the site. Low-traffic sites may show "not enough data" for months.
   - **Enhancements:** breadcrumbs. FAQ rich results no longer exist, so none will appear for FAQs.

## 4. Bing Webmaster Tools

1. Go to https://www.bing.com/webmasters, sign in and choose **Import from Google Search Console**. This is the easiest option once Google is verified. Otherwise add the site manually.
2. If verifying manually: copy the `msvalidate.01` meta tag value into `BING_SITE_VERIFICATION`, rebuild and upload.
3. Submit `https://medihubx.com/sitemap.xml`.
4. Bing results also feed Microsoft Copilot and are reportedly used by other AI products. Check **Search Performance** and **Recommendations** monthly.
5. **Optional: IndexNow.** This tells Bing and others when pages change. Generate a key, add `public/<key>.txt` containing the key, and after each deploy POST the changed URLs to `https://api.indexnow.org/indexnow` (see https://www.indexnow.org/documentation). Google does not use IndexNow.

## 5. Google Analytics 4 (optional)

1. Create a GA4 property and a Web data stream for `https://medihubx.com` in Google Analytics.
2. **Admin → Data settings → Data retention:** choose the shortest period that meets your needs.
3. **Admin → Data collection:** keep Google signals **off** (the site does not use advertising features).
4. Put the Measurement ID (`G-…`) in `NEXT_PUBLIC_GA_MEASUREMENT_ID`, rebuild and upload. The build automatically allows Google Analytics in the Content-Security-Policy.
5. **What visitors see:** a consent banner. Nothing loads until they click **Accept**, and they can change their choice with "Cookie settings" in the footer.
6. **Events sent** (no names, emails, phone numbers, organisation names or messages are ever sent):
   - `generate_lead`: inquiry or partner form accepted by the server (with inquiry category and organisation type)
   - `click_phone`, `click_email`: tap on a phone number or the email address
   - `click_cta`: main call-to-action buttons
   - `product_inquiry`: "Inquire" from a product page
   - `click_whatsapp`: WhatsApp button (floating, mobile bar, pop-up)
   - `open_lead_form`: "Get a Quote" / "Enquire Now" pop-up opened (the lead itself is `generate_lead`)
7. In GA4, mark `generate_lead` as a **key event** (conversion).
8. Link GA4 to Search Console (**Admin → Product links**).
9. Update the privacy policy to describe analytics before turning it on. India's DPDP Rules were notified on 14 Nov 2025, and most consent and notice duties apply from around May 2027. The consent banner already follows that approach.

## 6. Local presence (do these outside the website)

- [ ] **Google Business Profile:** create one only if customers can actually visit or contact the Kasarwadi office, using exactly the same name, address and phone as the site. Add real photos of the office.
- [ ] **Profiles:** create LinkedIn and other real company profiles, then add their URLs to `siteConfig.social` so they appear in the footer and in Organization `sameAs`.
- [ ] **Directories:** keep any IndiaMART or similar listings consistent with the website details.
- [ ] **Directory listings for the target markets:** list genuinely on IndiaMART, Justdial and TradeIndia with the same name, address and phone numbers, linking to the matching `/service-areas` page. Directories dominate local results (see SEO/MAHARASHTRA-SEO.md).
- [ ] **Do not** create Google Business Profiles or directory addresses for cities where MedihubX has no premises.
- [ ] **Licences and GSTIN:** when issued, add them to `company.drugLicences` and `company.gstin` in `src/config/site.ts`, rebuild and re-upload.

## 7. First 90 days

- [ ] Week 1: check Search Console for crawl or indexing errors, and fix any 404s it reports.
- [ ] Month 1: publish the first 1–2 approved articles from CONTENT-STRATEGY.md and request indexing.
- [ ] Monthly:
  - [ ] Review queries per page.
  - [ ] Improve titles and descriptions for pages with impressions but few clicks.
  - [ ] Add FAQs for real questions customers ask.
- [ ] Replace stock and AI-generated images with real MedihubX photos as they become available (SEO/IMAGE-ASSETS.md).
- [ ] When the real product catalogue is connected, product pages become indexable and appear in the sitemap automatically (`CONTENT_SOURCE=api`).
