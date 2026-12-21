# Maharashtra regional SEO: what was built and why

Date: 22 December 2026. Target markets approved by MedihubX on this date:
Pune, Pimpri-Chinchwad, Ahilyanagar (Ahmednagar), Nashik, Dhule, Jalgaon, Kolhapur, Satara, Sangli, Nandurbar.

Supporting research (kept in this folder):
- [MAHARASHTRA-KEYWORDS.md](MAHARASHTRA-KEYWORDS.md): about 215 Google Autocomplete lookups (India, English) and 6 web searches. **No search volumes were available; none are given.**
- [MAHARASHTRA-CITY-FACTS.md](MAHARASHTRA-CITY-FACTS.md): district, division, FDA office and public medical colleges per city, each with its source and an official/secondary/unconfirmed tag.

## 1. Key findings

| Finding | What we did |
|---|---|
| The strongest local query pattern is "pharma distributors in <city>", then "medicine distributors", "surgical distributors" and "wholesale medical" | Each city page targets "pharma distributors in <city>" as its primary keyword, with no primary reused across pages |
| Distribution searches still use **Ahmednagar**; no "Ahilyanagar" seed returned distribution suggestions | Page uses the official name with the old one: "Ahilyanagar (Ahmednagar)" in title and H1, plus a naming FAQ |
| **Nandurbar** returned no B2B distribution searches at all | Combined with Dhule on one page (`/service-areas/dhule-nandurbar`) instead of a thin standalone page |
| Pune and Pimpri-Chinchwad are one market (PCMC is inside Pune district) and MedihubX's office is there | One page, `/service-areas/pune-pimpri-chinchwad` |
| Results are dominated by directories (IndiaMART, Justdial, D&B) and PCD-franchise ads; few company sites rank | Clear B2B wording on every page; NAP consistency and genuine directory listings added to the launch checklist |
| "Medical agency" is the local term for a drug wholesaler, but searches for it are mostly for named firms | Used naturally in copy (Nashik, Jalgaon), not targeted |
| "PCD / pharma franchise" is a different business model | Not targeted anywhere |

## 2. Pages created

| URL | Primary keyword | Title (site name appended) |
|---|---|---|
| `/service-areas` | pharma distributors in maharashtra | Pharmaceutical Distribution in Maharashtra |
| `/service-areas/pune-pimpri-chinchwad` | pharma distributors in pune | Pharma Distributors in Pune & Pimpri-Chinchwad |
| `/service-areas/ahilyanagar` | pharma distributors in ahmednagar | Pharma Distributors in Ahilyanagar (Ahmednagar) |
| `/service-areas/nashik` | pharma distributors in nashik | Pharma Distributors in Nashik for Hospitals |
| `/service-areas/dhule-nandurbar` | pharma distributors in dhule | Pharma Distributors in Dhule & Nandurbar |
| `/service-areas/jalgaon` | pharma distributors in jalgaon | Pharma Distributors in Jalgaon, Khandesh |
| `/service-areas/kolhapur` | pharma distributors in kolhapur | Pharma Distributors in Kolhapur, Maharashtra |
| `/service-areas/satara` | pharma distributors in satara | Pharma Distributors in Satara District |
| `/service-areas/sangli` | pharma distributors in sangli | Pharma Distributors in Sangli & Miraj |

Secondary keywords for each page are listed in `src/content/location-data.ts` (`keywords`) and in section 6 of MAHARASHTRA-KEYWORDS.md.

### What makes each city page different (not a template with the name swapped)
- Its own lead, two local-context paragraphs, card summary and four "what we coordinate" lines.
- A "<City> at a glance" list of **sourced** public facts: district, revenue division, the FDA Maharashtra office for the district, government medical college(s) and, for Nashik, MUHS and the Civil Surgeon's hospital network. Every fact links to its official source.
- Three or four city-specific FAQs, drawn from real query patterns (e.g. "Is Ahilyanagar the same as Ahmednagar?", "Who supplies surgical items to hospitals in Kolhapur?").
- An original schematic map with the city highlighted.

### Honesty rules applied on every page
- MedihubX's only premises is the Kasarwadi, Pimpri-Chinchwad office. Each non-Pune page says plainly that there is **no office or warehouse** in that city.
- No delivery times, no distances, no fleet, no local branches, no named customers. Supply is "confirmed for each inquiry".
- Public hospitals and colleges are given as local context only; no implication that they are customers.
- Facts the research could not confirm from an official source (road distances, highway numbers, the exact Ahilyanagar notification text, YCMH figures) were left out.
- The map caption says positions are approximate and lines show coordination, not delivery routes.

## 3. Internal linking added
- Header: Solutions menu → "Service Areas in Maharashtra".
- Footer: "Service Areas" in the Company column, plus a row linking all eight location pages on every page.
- Home: "Serving hospitals and pharmacies across Maharashtra" section with the map and links grouped by region; new FAQ "Which areas does MedihubX serve?".
- Each solution page and the Contact page: a "<Topic> across Maharashtra" strip linking every location.
- Each city page links to the four solution pages, the hub, and every other city.
- Each city page's "Request a quote" button pre-fills the inquiry form with "Supply to <city>".

## 4. Structured data and machine-readable files
- Organization `areaServed`: Maharashtra (State) plus the 11 cities (Pune, Pimpri-Chinchwad, Ahilyanagar, Nashik, Dhule, Nandurbar, Jalgaon, Kolhapur, Satara, Sangli, Miraj).
- City pages: BreadcrumbList and FAQPage. **No LocalBusiness markup on city pages**, because MedihubX has no premises there.
- `sitemap.xml`: hub (priority 0.8) and 8 city pages (0.7).
- `llms.txt`: new "Service areas" section listing every page.

## 5. Compliance details (licences, GSTIN)
`src/config/site.ts` → `company.gstin` and `company.drugLicences` are empty. When the confirmed values are added:
- they appear in "Company details" on the About page;
- GSTIN becomes `taxID` and each licence an extra `identifier` in the Organization structured data.
Nothing is shown or claimed until then.

## 6. Next steps (off-site, where most local ranking comes from)
1. Google Business Profile for the Kasarwadi office only, using the exact same name, address and phone numbers as the site. Do not create profiles for cities without premises.
2. Genuine listings on IndiaMART, Justdial and TradeIndia with the same details, linking to the most relevant city page.
3. Once Search Console is live, compare impressions for "Ahmednagar" vs "Ahilyanagar" and for Nandurbar; split Dhule and Nandurbar into separate pages only if Nandurbar shows real demand.
4. Check search volumes in Google Keyword Planner before investing in more city content.
5. Add verified local information over time (e.g. confirmed delivery arrangements, a real photo of the office) to strengthen each page.
