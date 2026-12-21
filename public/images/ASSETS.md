# Image asset inventory

All photographs are from [Unsplash](https://unsplash.com) and used under the
[Unsplash License](https://unsplash.com/license): free for commercial and
non-commercial use, no permission or attribution required. Photos must not be
sold unaltered or used to build a competing image service. Each photo was found
with the "Free" licence filter on Unsplash, so none are Unsplash+ images.

**Processing:** Each photo was downloaded from the Unsplash CDN, resized to a
maximum width of 2000 px and stored here as WebP (quality 78). When a page is
viewed, `next/image` serves responsive AVIF/WebP sizes.

**Important:** These are generic stock photos. They do not show MedihubX's
premises, staff, products, customers or partners. Replace them with MedihubX's
own photography when it is available. Keep the same file name, or update the
path in `src/content/solutions.ts` or the page that uses it.

| File | Shows | Used on | Source |
| --- | --- | --- | --- |
| `warehouse-cartons-racking.webp` | Warehouse aisle with high racking and palletised cartons | Home hero background, Solutions banner, warehouse CTA, wholesale procurement, placeholder article | https://unsplash.com/photos/BNBA1h-NgdY |
| `pharmacy-storeroom.webp` | Pharmaceutical storeroom shelving with medicine cartons (no readable brands) | Pharmaceutical Distribution banner and card, institutional supply, placeholder article | https://unsplash.com/photos/tvP6pCnq9iI |
| `warehouse-team-aisle.webp` | Two warehouse staff with scanner and clipboard in a shelving aisle | Home hero tile, Warehouse & Inventory card and overview, About, Technology | https://unsplash.com/photos/ZlOlRnWk8zU |
| `distribution-centre-totes.webp` | Distribution centre with racking and picking totes | Warehouse & Inventory banner, distribution coordination, Technology CTA, placeholder article | https://unsplash.com/photos/sczNLg6rrhQ |
| `pharmacy-dispensary.webp` | Pharmacist taking a carton from a pharmacy shelf | Home "Why work with us", Hospital & Pharmacy card and overview, pharmacy supply, placeholder article | https://unsplash.com/photos/byGTytEGjBo |
| `order-processing-tablet.webp` | Two people checking stock on a tablet beside shelves | Technology Platform banner, technology sections, About, placeholder article | https://unsplash.com/photos/r--jcbaXgek |
| `hero-warehouse.webp` | Warehouse shelving with cartons | Insights banner | https://unsplash.com/photos/jcav1COVvOc |
| `solutions-warehouse.webp` | Large warehouse with boxed stock | Medical supplies overview, institutional procurement | https://unsplash.com/photos/-aCrA9FmT8Y |
| `products-medicines.webp` | Unbranded blister packs | Products banner, medicine sourcing, pharmaceutical overview and CTA | https://unsplash.com/photos/RS0-h_pyByk |
| `cta-medical-supplies.webp` | Pills, syringe and scissors on blue | Medical consumables, medical supplies CTA | https://unsplash.com/photos/FnOR2gfCn-8 |
| `surgical-instrument-tray.webp` | Surgical scissors on a stainless-steel tray (cropped to remove labelled bottles) | Medical & Surgical Supplies banner and card, surgical supplies, placeholder article | https://images.unsplash.com/photo-1690306815542-3c0e7b85e996 (replaced an earlier photo that showed a brand name on sterile packs) |
| `hero-pharma-storeroom.webp` | Storeroom worker checking stock in an aisle of blue bins (store signs blurred, image mirrored) | Home hero tile "Pharmaceutical Distribution" | https://images.unsplash.com/photo-1741707038845-873c564e813a |
| `hospital-clinicians-tablet.webp` | Two clinicians reviewing information on a tablet | Hospital & Pharmacy banner and CTA, institutional supply, hospital consumables, placeholder article | https://images.unsplash.com/photo-1758691463203-cce9d415b2b5 |
| `about-team-meeting.webp` | Business team in discussion at a meeting table | About banner | https://images.unsplash.com/photo-1758518731706-be5d5230e5a5 |
| `contact-support-team.webp` | Support team members wearing headsets (monitor logo blurred) | Contact banner | https://images.unsplash.com/photo-1766066014237-00645c74e9c6 |
| `partners-handshake.webp` | Two business partners shaking hands at a table | Supply Partners banner; closing "Request an inquiry" band | https://images.unsplash.com/photo-1758519288905-38b7b00c1023 |
| `healthcare-equipment-theatre.webp` | Operating theatre equipment (no patients) | Healthcare equipment | https://unsplash.com/photos/LPurJnihmQI |
| `partners-manufacturing.webp` | Industrial machinery in a facility | Supply Partners section, supplier coordination | https://unsplash.com/photos/K-AGcjpmU-c |
| `pattern-network.svg`, `pattern-cross.svg` | Brand-colour patterns | Section backgrounds | Original artwork created for this project |

**Removed in the pharmaceutical repositioning:** all data center, server, network-cable, circuit-board, code and generic training or meeting photos, because they don't fit a pharmaceutical distribution company.

Photos were rejected if they showed real drug brand names, product logos or
identifiable patients, or if they were in portrait orientation. A delivery-van photo was rejected because it showed retailer logos. The site uses no photo that implies MedihubX operates its own delivery fleet.

## Product photos (`products/`)

Representative photos of each **product type**, used on the 13 sample catalog entries.
They are flagged `representative: true`, so the site labels them "Representative image"
and the product page explains they don't show a specific product. Replace them with real
product photos when real catalog data is connected. Same licence (Unsplash License);
the source is the Unsplash image ID.

| File | Shows | Used on | Source (Unsplash image) |
| --- | --- | --- | --- |
| `products/examination-gloves.webp` | Hand in a blue nitrile glove | Sample examination gloves | https://images.unsplash.com/photo-1599412227383-b7d4751c8765 |
| `products/wound-dressing-pack.webp` | Rolled crepe bandages | Sample wound dressing pack | https://images.unsplash.com/photo-1684248655527-46bee8e79029 |
| `products/syringe-assortment.webp` | Plastic syringe on white | Sample syringe assortment | https://images.unsplash.com/photo-1592997372159-c00da1b3c6e4 |
| `products/surgical-instrument-set.webp` | Surgical scissors and forceps on a cloth | Sample surgical instrument set | https://images.unsplash.com/photo-1668453598237-27098d2575ac |
| `products/suture-material.webp` | Scissors on an instrument tray (cropped to remove labelled bottles) | Sample suture material | https://images.unsplash.com/photo-1690306815542-3c0e7b85e996 |
| `products/surgical-drape.webp` | Empty operating room | Sample surgical drape | https://images.unsplash.com/photo-1551076805-e1869033e561 |
| `products/patient-monitor.webp` | Patient monitor with vital signs (generic "MONITOR" label only) | Sample patient monitor | https://images.unsplash.com/photo-1513224502586-d1e602410265 |
| `products/examination-couch.webp` | Clinical room with adjustable bed and couch | Sample examination couch | https://images.unsplash.com/photo-1512678080530-7760d81faba6 |
| `products/oral-solid-medicine.webp` | Unbranded tablet blister packs on blue | Sample oral solid medicine | https://images.unsplash.com/photo-1584308666744-24d5c474f2ae |
| `products/injectable-medicine.webp` | Glass vials, ampoules and infusion bottle | Sample injectable medicine | https://images.unsplash.com/photo-1576671081837-49000212a370 |
| `products/hospital-bed-linen-set.webp` | Hospital beds made up with linen | Sample hospital bed linen set | https://images.unsplash.com/photo-1613377512409-59c33c10c821 |
| `products/patient-identification-bands.webp` | Arm in a hospital bed with wristband (no face) | Sample patient identification bands | https://images.unsplash.com/photo-1712232415605-1f962c02f686 |
| `products/oral-solid-dosage-pack.webp` | Hand opening a plain carton of foil-packed tablets | Sample oral solid dosage pack | https://images.unsplash.com/photo-1762328494330-6bed4db5e7f9 |

Rejected for products: photos with readable brand names on packaging (a sterile
instrument-pack photo and a vial photo), and photos of identifiable patients.
