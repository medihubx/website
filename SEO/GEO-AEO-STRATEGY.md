# GEO and AEO strategy (AI search and answer engines)

Last reviewed: 22 Dec 2026. Sources are listed at the end. No search engine or AI assistant guarantees that it will show or cite any site. The aim is for MedihubX to be easy to understand, consistent and accurate wherever it appears.

## 1. What actually drives visibility in AI answers

- **Google AI Overviews and AI Mode** use the normal Google index. Google says no special files, markup or Markdown are needed: a page must be indexed and eligible for a snippet. Search Console also has a setting for "Search generative AI features", so check it after verification.
- **ChatGPT search, Perplexity, Claude and Copilot** read public pages through their own search crawlers and Bing. These crawlers have to be allowed in robots.txt.
- **Clear, factual, consistent pages** are what these systems quote. The site therefore answers real questions directly, in plain HTML that renders without JavaScript.

## 2. Entity optimisation (one consistent company identity)

The same facts appear everywhere, all generated from `src/config/site.ts`:

| Fact | Where it appears |
|---|---|
| Name "MedihubX" and legal name "Medihubx Private Limited" | Header, footer, About, Contact, Organization structured data, llms.txt |
| CIN U86100PN2026PTC260375, RoC Pune, incorporated 16 Sep 2026 | About (company details), footer, Organization `identifier`, llms.txt |
| Office: Office no. 509, 5th floor, A-Building, Gera Imperium Gateway, near Nashik Phata metro station, Kasarwadi, Pimpri-Chinchwad, Pune 411034 | Contact, About, footer, Organization `address`, llms.txt, home FAQ |
| Phone +91 70406 36354, +91 94200 05362, email info@medihubx.com | Header, Contact, footer, Organization `contactPoint`, llms.txt |
| One-sentence description: B2B pharmaceutical distribution and healthcare supply-chain company in Pune | Meta descriptions, About intro, Organization `description`, llms.txt |
| What it is *not*: an online pharmacy, a manufacturer or a software vendor | Home FAQ, Technology FAQ, llms.txt |

**Keep consistent outside the site:** Google Business Profile, LinkedIn, IndiaMART or other directories, and MCA records should use exactly the same name, address and phone numbers. Add profile URLs to `siteConfig.social` once they exist, and they will appear in `sameAs`.

Pharmarack is also registered in Pune. Consistent naming helps search engines keep the two companies apart.

## 3. Answer-engine content (AEO)

- **FAQ sections** on 7 pages: home, the four solution pages, Technology and Supply Partners. Content is in `src/content/faqs.ts`.
  - Questions come from real Google autocomplete queries (see KEYWORD-RESEARCH.md §G).
  - Each answer opens with a direct one- or two-sentence answer.
  - General industry explanations are kept separate from statements about MedihubX.
  - Regulatory statements link to CDSCO.
  - No question is repeated on two pages.
- **Workflow explanations:** the home page and Hospital & Pharmacy page show the supply flow, Manufacturer/Supplier → Distribution → Warehouse → Order processing → Hospital/Pharmacy → Delivery coordination, labelled as an overview of the business model.
- **Definitions in headings:** for example "What is pharmaceutical distribution?" and "What are FIFO and FEFO?".
- **Rendering:** FAQs use native `<details>` elements. The answers are in the HTML for crawlers even while collapsed, and the first answer is open by default.

## 4. Structured data (JSON-LD)

| Type | Where | Notes |
|---|---|---|
| Organization | Home page | `@id`, name, legalName, alternateName, logo, description, foundingDate, CIN as `identifier`, address, email, telephone, contactPoint, knowsAbout. No ratings or reviews (self-serving reviews are ineligible). `areaServed`: Maharashtra plus the 11 focus-market cities (approved 22 Dec 2026). `taxID` (GSTIN) and licence `identifier`s are added automatically once `company.gstin` / `company.drugLicences` are filled in; `sameAs` only with real profiles. |
| WebSite | Home page | Links to the Organization by `@id`, `inLanguage: en-IN`. |
| BreadcrumbList | Every inner page | Mirrors the visible breadcrumbs. |
| FAQPage | Pages with FAQ sections | Matches the visible questions exactly. Google stopped showing FAQ rich results on 7 May 2026, so this is semantic markup only and no rich result is expected. |
| Article | Article pages | Placeholder articles are noindex. Real articles should add an author and dates only when they are genuine. |
| Product | **Not used** | Product snippets need offers, reviews or ratings. The catalogue has no prices or reviews and none may be invented. |
| LocalBusiness / WholesaleStore | **Not used yet** (and never on city pages, where MedihubX has no premises) | Add only after the business confirms the office is a real place where customers can be served, ideally once a Google Business Profile exists. |

You can validate the markup with Google's Rich Results Test and the Schema.org validator once the site is live.

## 5. Crawler access policy (robots.txt)

Generated by `src/app/robots.ts`. Before launch (`ALLOW_INDEXING=false`) every crawler is blocked. After launch:

| Group | User agents | Policy | Why |
|---|---|---|---|
| Search engines | Googlebot, Bingbot, DuckDuckBot, Applebot | Allowed | Organic search |
| AI search and assistants | OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Claude-SearchBot, Claude-User | Allowed | Lets AI answers find and cite MedihubX |
| AI training | Google-Extended, GPTBot, ClaudeBot, Applebot-Extended, CCBot | Allowed (business decision) | Blocking these does **not** affect search visibility. To opt out of AI training, change this group to `disallow: "/"`. |
| Everyone | * | Allowed | |

Every group disallows `/api/` and `/inquiry.php`. Robots.txt is not security: the inquiry handler validates its own input and rate-limits requests.

**Watch in 2027:**
- Google and Bing announced a shared robots.txt group for AI training. Their pages spell the token differently, so check the current spelling before using it.
- Bing's AI preference controls take effect in February–March 2027.

## 6. llms.txt

`/llms.txt` is generated from the site configuration at build time (`src/app/llms.txt/route.ts`). It contains a company summary, the main pages and contact details.

It is a community proposal (llmstxt.org). Google says Search does not use it, and no AI provider has confirmed that it does. It is cheap to keep but has no proven effect on ranking.

## 7. Trust (E-E-A-T) signals in place

- **Company identity:** registered legal name, CIN, registrar, address, phone numbers, email and directors are shown on the About page.
- **No fabricated credentials:** no invented licences, certifications, customers, partners, statistics or author credentials.
- **Unconfirmed capabilities are labelled:** "Needs confirmation", "To be confirmed" and "Proposed capability" mark anything not yet verified.
- **Sources:** regulatory answers link to CDSCO.
- **Editorial standard for future articles** (see CONTENT-STRATEGY.md):
  - a named author or "MedihubX editorial team";
  - a real publication date;
  - citations for regulatory or statistical claims;
  - no medical advice.

## Sources

- Google, AI features and your website: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google Search Central changelog (FAQ rich results retired 7 May 2026; llms.txt note 15 Jun 2026): https://developers.google.com/search/updates
- Google, Organization structured data: https://developers.google.com/search/docs/appearance/structured-data/organization
- Google, Product snippets: https://developers.google.com/search/docs/appearance/structured-data/product-snippet
- llms.txt proposal: https://llmstxt.org
- CDSCO guidance documents: https://cdsco.gov.in/opencms/opencms/en/Acts-and-rules/Guidance-documents

## 8. Regional answers (added 22 Dec 2026)

- Each Maharashtra city page answers the questions buyers there actually search (from autocomplete patterns), for example "Is Ahilyanagar the same as Ahmednagar?" and "Who supplies surgical items to hospitals in Kolhapur?". Answers are short, factual and state coverage honestly.
- Local facts are written as plain statements with a linked official source (Government of Maharashtra district list, FDA Maharashtra directory, DMER, institution websites), which makes them easy for answer engines to quote and verify.
- The hub page carries a Maharashtra FAQ (areas served, premises, FDA Maharashtra's role) and `llms.txt` lists every service-area page. Details: MAHARASHTRA-SEO.md.
