# Content strategy

## Audience

These are Indian B2B buyers and suppliers in the healthcare supply chain:

- **Buyers:** hospital purchase teams and pharmacy heads, owners of retail and chain pharmacies, clinic and institution administrators.
- **Suppliers:** pharmaceutical manufacturers' commercial teams, distributors and stockists, medical supply companies.

They search in English using Indian trade terms, for example "pharma distributor", "stockist", "C&F", "surgical consumables", "wholesale drug licence" and "bulk medicine supplier". Patients are not the audience, and the site gives no medical advice.

## Page-by-page content (what each page is for)

| Page | Job of the page | Content in place | Next improvement |
|---|---|---|---|
| Home | Say clearly what MedihubX is, where it is, and who it serves; route visitors to a solution or the inquiry form | Hero with Pune location, four solution areas, platform overview, supply flow, reasons to work with MedihubX, FAQ, inquiry steps, CTA | Replace stock photos with real office or warehouse photos |
| About | Establish the company entity and trust | Purpose, mission/vision (pending director approval), values, directors and messages, company registration details, map | Add licence numbers once they are issued and verified |
| Pharmaceutical Distribution | Rank for "medicine wholesale distributor / pharmaceutical distribution" | Six services, regulated-products note, FAQ on distribution, C&F/stockist roles, licensing | Confirm which medicine categories MedihubX handles |
| Medical & Surgical Supplies | "surgical consumables supplier", "medical consumables" | Five services, product category links, FAQ on consumables and device rules | Confirm the actual product range, then add real catalogue entries |
| Hospital & Pharmacy | "hospital medicine supplier", "hospital procurement" | Ordering workflow, platform support, FAQ on procurement and pharmacy inventory | Add a downloadable requirement-list template |
| Warehouse & Inventory | "pharmaceutical warehouse management" | Stock-record approach, capability statuses, FAQ on FEFO and GDP | Confirm capabilities (batch/expiry, barcodes) to remove the "proposed" labels |
| Technology | Explain the in-house application (informational) | Modules with status labels, illustrative interface, FAQ | Add real screenshots once approved |
| Products | Show the categories MedihubX handles | Searchable catalogue (sample entries are noindex) | Connect real product data (see README → CMS) |
| Supply Partners | Attract manufacturers and distributors | Partner types, process, form, FAQ | Add the onboarding documents list |
| Insights | Informational content hub | Layout with placeholder articles (noindex) | Publish the first articles in the calendar below |
| Contact | Convert | Form, phone, email, map, links to service areas | — |
| Service areas hub | "pharma distributors in maharashtra" | Map, regions, links to every city page, FAQ | Add verified delivery arrangements when confirmed |
| 8 city pages | "pharma distributors in <city>" (one primary each) | Local context, sourced public facts, city FAQs, links to solutions | Add real local information over time; never add unverified premises or delivery promises |

## Internal linking rules

- Every solution page links to the inquiry form with its own inquiry category preselected, to related product categories, and to the other solutions through the navigation.
- FAQ answers mention the relevant service in plain words. When articles are published, each one must link to **one** primary solution page and to the contact page.
- Use descriptive link text, for example "pharmaceutical distribution services", never "click here".
- Don't create several pages targeting the same primary keyword (see KEYWORD-RESEARCH.md map).
- City pages link to the four solution pages; solution pages and Contact link back through the "across Maharashtra" strip. Articles that mention a city should link to that city's page.

## Editorial standards (every article)

1. Answers one real question from KEYWORD-RESEARCH.md, with the answer in the first paragraph.
2. Has a clear audience: buyer, supplier or both.
3. Uses reliable sources for any regulatory or statistical statement and links to them, for example CDSCO, the Drugs Rules 1945, PIB research papers or state drug control departments.
4. Separates general industry information from statements about MedihubX.
5. Is attributed to a real author with their real role, or to "MedihubX editorial team". Never invent credentials.
6. Has a real publication date, and a "last updated" date only when the content actually changed.
7. Has a unique title (≤ 60 characters), a meta description (120–160 characters) and an image with alt text.
8. Contains no medical advice, no dosage or treatment information, and no claims about product suitability.
9. Is reviewed and approved by a MedihubX director before publishing.

### Article template

```
Title: <question or clear topic>  (≤ 60 characters)
Excerpt / meta description: <one-sentence answer, 120–160 characters>
Category: <one of src/config/categories.ts article categories>
Author: <real name and role, or MedihubX editorial team>
Published: <YYYY-MM-DD>

Opening answer (2–3 sentences that answer the question directly)
## Why it matters for <hospitals / pharmacies / suppliers>
## How it works (numbered steps or a table where useful)
## What to check / common mistakes
## How MedihubX can help (one short paragraph + link to the solution page)
Sources (linked)
```

## Editorial calendar: 30 article ideas, prioritised

Priority is based on business relevance and real search evidence from Google autocomplete. No search volumes were available.

| # | Article | Target question / keyword | Links to | Priority | Suggested month |
|---|---|---|---|---|---|
| 1 | How the pharmaceutical supply chain works in India | pharmaceutical supply chain in India | Pharmaceutical Distribution | High | Jan 2027 |
| 2 | Distributor, stockist, super stockist and C&F agent: what's the difference? | difference between distributor and stockist | Pharmaceutical Distribution | High | Jan 2027 |
| 3 | Hospital medicine procurement: a practical guide for purchase teams | hospital procurement process | Hospital & Pharmacy | High | Jan 2027 |
| 4 | Pharmacy inventory management: FEFO, stock rotation and expiry control | how to manage pharmacy inventory | Warehouse & Inventory | High | Feb 2027 |
| 5 | Good Distribution Practices for medicines in India (CDSCO draft guideline explained) | what is GDP in pharma | Warehouse & Inventory | High | Feb 2027 |
| 6 | Hospital and surgical consumables: a category guide for buyers | what are surgical consumables | Medical Supplies | High | Feb 2027 |
| 7 | Wholesale drug licences (Forms 20B and 21B): what buyers should verify | wholesale drug licence | Pharmaceutical Distribution | Medium (verify every fact against the Drugs Rules) | Mar 2027 |
| 8 | Pharmaceutical warehouse management explained | pharmaceutical warehouse management | Warehouse & Inventory | Medium | Mar 2027 |
| 9 | How pharmacies can organise medicine reordering | pharmacy procurement | Hospital & Pharmacy | Medium | Mar 2027 |
| 10 | Why accurate stock records matter in medicine distribution | importance of inventory management | Warehouse & Inventory | Medium | Apr 2027 |
| 11 | Medical consumables procurement for hospitals | medical consumables supplier | Medical Supplies | Medium | Apr 2027 |
| 12 | Pharmaceutical order management: from request to delivery | pharmacy order management | Technology | Medium | Apr 2027 |
| 13 | Cold chain basics for pharmacies and hospitals (only if MedihubX handles cold-chain items) | what is cold chain in pharma | Warehouse & Inventory | Medium | May 2027 |
| 14 | Barcodes and QR codes on medicine packs (Schedule H2) | medicine QR code India | Warehouse & Inventory | Medium | May 2027 |
| 15 | How manufacturers choose a distributor in Maharashtra | pharma distributors in Maharashtra | Supply Partners | Medium | May 2027 |
| 16 | Consolidating suppliers: benefits for hospital purchase teams | hospital supplier consolidation | Hospital & Pharmacy | Medium | Jun 2027 |
| 17 | Product recalls: what distributors and pharmacies need to do | drug recall process India | Warehouse & Inventory | Medium | Jun 2027 |
| 18 | Medicine stock coordination between warehouse and pharmacy | stock coordination | Warehouse & Inventory | Low | Jun 2027 |
| 19 | Challenges in healthcare supply-chain coordination | healthcare supply chain challenges India | Solutions | Low | Jul 2027 |
| 20 | Digital tools in pharmaceutical distribution | pharma distribution technology | Technology | Low | Jul 2027 |
| 21 | Building a hospital requirement list (with template) | hospital requirement list | Hospital & Pharmacy | Medium | Jul 2027 |
| 22 | Near-expiry stock: how pharmacies and distributors handle it | near expiry medicines | Warehouse & Inventory | Low | Aug 2027 |
| 23 | Wholesale pharmaceutical business processes explained | pharmaceutical wholesale business | Pharmaceutical Distribution | Low | Aug 2027 |
| 24 | Supplier onboarding: documents a distributor asks for | pharma supplier documents | Supply Partners | Medium | Aug 2027 |
| 25 | Surgical supplies for small hospitals and clinics | surgical supplies distributor | Medical Supplies | Low | Sep 2027 |
| 26 | Medicine storage conditions: what the labels mean | medicine storage temperature | Warehouse & Inventory | Low | Sep 2027 |
| 27 | Healthcare supplier and distributor collaboration | supplier distributor partnership | Supply Partners | Low | Sep 2027 |
| 28 | Pharmaceutical distribution workflow, step by step | pharmaceutical distribution workflow | Pharmaceutical Distribution | Low | Oct 2027 |
| 29 | India's pharmaceutical industry: key facts (with PIB sources) | Indian pharmaceutical industry | Insights hub | Low | Oct 2027 |
| 30 | Building more efficient healthcare supply chains | efficient healthcare supply chain | Solutions | Low | Nov 2027 |

**Do not mass-publish.** One or two well-researched, approved articles a month are better than many thin ones. Until real articles are approved, the placeholder articles stay in place and stay noindex.

## Useful official sources for articles

- CDSCO acts, rules and guidance: https://cdsco.gov.in/opencms/opencms/en/Acts-and-rules/Guidance-documents
- Drugs Rules, 1945 (consolidated): https://cdsco.gov.in/opencms/opencms/en/Acts-and-rules/Drugs-Rules/
- CDSCO draft GDP guideline (cite as draft): https://cdsco.gov.in/opencms/export/sites/CDSCO_WEB/Pdf-documents/New-Drugs/GDP.pdf
- PIB Research, India's pharmaceuticals in global healthcare (21 Mar 2026): https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/mar/doc2026321831401.pdf
- PIB Research, Maintaining drug standards (15 Dec 2026): https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/dec/doc_10759_20261215_10162901.pdf
- NPPA: https://www.nppa.gov.in/
