# Image asset inventory

Every image on the site, where it is used, where it came from and its licence.
(Kept here, outside `public/`, so the inventory is not published on the live site.)

**Optimisation status (all images):** stored locally as WebP (no hotlinking); served by `next/image`
as responsive AVIF/WebP with explicit width and height (no layout shift); lazy-loaded below the fold,
eager for banners and the home hero; descriptive alt text on informative images and `alt=""` on
decorative backgrounds; descriptive file names.

**AI-generated images supplied by MedihubX:** four images were supplied by MedihubX on 22 Dec 2026,
generated with ChatGPT's image generator. They show illustrative people, not MedihubX staff, and carry
no readable brand names. Under OpenAI's terms the user who generated them owns the output; MedihubX
should keep a record of who created them. They were converted to WebP at their original size (968 to
1290 px wide), so they are used in mid-size slots rather than full-width banners.

All other photographs are from [Unsplash](https://unsplash.com) and used under the
[Unsplash License](https://unsplash.com/license): free for commercial and
non-commercial use, no permission or attribution required. Photos must not be
sold unaltered or used to build a competing image service. Each photo was found
with the "Free" licence filter on Unsplash, so none are Unsplash+ images.

**Processing:** Each photo was downloaded from the Unsplash CDN, resized to a
maximum width of 2000 px and stored here as WebP (quality 78). When a page is
viewed, `next/image` serves responsive AVIF/WebP sizes.

**One photo, one place:** every page photo below appears in exactly one place on
the site, so no photo repeats from page to page. (An article's photo also shows on
its own article page and in "related articles" cards, because it is the same
article.) Keep it that way when replacing photos: add a new file rather than
reusing one that is already listed.

**Important:** These are generic stock photos. They do not show MedihubX's
premises, staff, products, customers or partners. Replace them with MedihubX's
own photography when it is available. Keep the same file name, or update the
path in `src/content/solutions.ts` or the page that uses it.

| File | Shows | Used on (one place only) | Source |
| --- | --- | --- | --- |
| `warehouse-cartons-racking.webp` | Warehouse aisle with high racking and palletised cartons | Home hero background | https://unsplash.com/photos/BNBA1h-NgdY |
| `hero-pharma-storeroom.webp` | Storeroom worker checking stock in an aisle of blue bins (store signs blurred, image mirrored) | Home hero tile "Pharmaceutical Distribution" | https://images.unsplash.com/photo-1741707038845-873c564e813a |
| `warehouse-team-aisle.webp` | Two warehouse staff with scanner and clipboard in a shelving aisle | Home hero tile "Warehouse & Inventory" | https://unsplash.com/photos/ZlOlRnWk8zU |
| `pharmacy-dispensary.webp` | Pharmacist taking a carton from a pharmacy shelf | Home "Why work with us" | https://unsplash.com/photos/byGTytEGjBo |
| `pharmacy-storeroom.webp` | Pharmaceutical storeroom shelving with medicine cartons (no readable brands) | Home solution card: Pharmaceutical Distribution | https://unsplash.com/photos/tvP6pCnq9iI |
| `medical-face-masks.webp` | Disposable face masks | Home solution card: Medical & Surgical Supplies | https://images.unsplash.com/photo-1622631090360-ba04acd2e02f |
| `hospital-corridor-nurse.webp` | Hospital staff moving equipment along a corridor | Home solution card: Hospital & Pharmacy | https://images.unsplash.com/photo-1517120026326-d87759a7b63b |
| `warehouse-forklift-pallets.webp` | Forklift carrying a pallet past racking | Home solution card: Warehouse & Inventory | https://images.unsplash.com/photo-1689942007186-099d175dd491 |
| `team-conference-room.webp` | Team meeting in a conference room | Home closing call-to-action band | https://images.unsplash.com/photo-1573164574572-cb89e39749b4 |
| `distribution-centre-aerial.webp` | Aerial view of a distribution centre | Solutions overview banner | https://images.unsplash.com/photo-1669003153363-6d7ba8e20c7e |
| `pharmacist-stock-check.webp` | Pharmacist checking a product in a storeroom | Solutions overview row: Pharmaceutical Distribution | https://images.unsplash.com/photo-1580281657529-557a6abb6387 |
| `medical-consumables-flatlay.webp` | Stethoscope, face mask and sample tubes | Solutions overview row: Medical & Surgical Supplies | https://images.unsplash.com/photo-1605176173609-a0067079b419 |
| `clinicians-tablet-closeup.webp` | Clinicians reviewing a tablet | Solutions overview row: Hospital & Pharmacy | https://images.unsplash.com/photo-1666886573531-48d2e3c2b684 |
| `wearable-barcode-scanner.webp` | Wrist-mounted barcode scanner (cropped to remove a shirt logo) | Solutions overview row: Warehouse & Inventory | https://images.unsplash.com/photo-1758543102367-da8b00ddf4da |
| `team-whiteboard-planning.webp` | Team planning at a whiteboard | Solutions overview call-to-action band | https://images.unsplash.com/photo-1557804506-669a67965ba0 |
| `pharmacy-aisle-bright.webp` | Bright pharmacy aisle, out of focus | Pharmaceutical Distribution banner | https://images.unsplash.com/photo-1576602976047-174e57a47881 |
| `pharmaceutical-storeroom-stock-check.webp` | Pharmacists checking medicine stock on tablets in a pharmaceutical storeroom (AI-generated) | Pharmaceutical Distribution overview | Supplied by MedihubX (AI-generated with ChatGPT image generation, 22 Dec 2026) |
| `pharma-production-line.webp` | Bottles on a filling line | Pharmaceutical Distribution: medicine sourcing | https://images.unsplash.com/photo-1745420052527-a75fcc6aba58 |
| `forklift-container-loading.webp` | Forklift unloading cartons from a container | Pharmaceutical Distribution: distribution coordination | https://images.unsplash.com/photo-1601912552080-0fb89fd08042 |
| `pharmacist-counter-advice.webp` | Pharmacist with a customer at the counter | Pharmaceutical Distribution: pharmacy supply support | https://images.unsplash.com/photo-1576091358783-a212ec293ff3 |
| `procurement-paperwork-laptop.webp` | Paperwork being reviewed beside a laptop | Pharmaceutical Distribution: wholesale procurement | https://images.unsplash.com/photo-1454165804606-c3d57bc86b40 |
| `supplier-call-laptop.webp` | Person on a phone call at a laptop | Pharmaceutical Distribution: supplier coordination | https://images.unsplash.com/photo-1663767117072-a97deef95956 |
| `clinic-desk-meeting.webp` | Clinician meeting a visitor at a desk | Pharmaceutical Distribution: institutional medicine supply | https://images.unsplash.com/photo-1758691462863-9e1b8a863140 |
| `pharmacy-shelf-jars.webp` | Pharmacy shelf of unlabelled jars | Pharmaceutical Distribution call-to-action band | https://images.unsplash.com/photo-1671108503276-1d3d5ab23a3a |
| `surgical-instrument-tray.webp` | Surgical scissors on a stainless-steel tray (cropped to remove labelled bottles) | Medical & Surgical Supplies banner | https://images.unsplash.com/photo-1690306815542-3c0e7b85e996 (replaced an earlier photo that showed a brand name on sterile packs) |
| `medical-equipment-team-review.webp` | Healthcare professionals and a procurement manager reviewing a patient monitor (AI-generated) | Medical & Surgical Supplies overview | Supplied by MedihubX (AI-generated with ChatGPT image generation, 22 Dec 2026) |
| `cta-medical-supplies.webp` | Pills, syringe and scissors on blue | Medical & Surgical Supplies: medical consumables | https://unsplash.com/photos/FnOR2gfCn-8 |
| `surgical-instruments-handover.webp` | Gloved hands passing a surgical instrument | Medical & Surgical Supplies: surgical supplies | https://images.unsplash.com/photo-1685997178488-704476a80ef2 |
| `hospital-supplies-trolley.webp` | Staff member pushing a supplies trolley | Medical & Surgical Supplies: hospital consumables | https://images.unsplash.com/photo-1706806594967-44e2b31f01d0 |
| `healthcare-equipment-theatre.webp` | Operating theatre equipment (no patients) | Medical & Surgical Supplies: healthcare equipment | https://unsplash.com/photos/LPurJnihmQI |
| `procurement-meeting-table.webp` | People taking notes at a meeting table | Medical & Surgical Supplies: institutional procurement | https://images.unsplash.com/photo-1517048676732-d65bc937f952 |
| `surgical-masks-closeup.webp` | Surgical masks close up | Medical & Surgical Supplies call-to-action band | https://images.unsplash.com/photo-1584634731339-252c581abfc5 |
| `hospital-clinicians-tablet.webp` | Two clinicians reviewing information on a tablet | Hospital & Pharmacy banner | https://images.unsplash.com/photo-1758691463203-cce9d415b2b5 |
| `pharmacist-restocking-shelves.webp` | Pharmacist arranging medicine packs on pharmacy shelves (AI-generated) | Hospital & Pharmacy overview | Supplied by MedihubX (AI-generated with ChatGPT image generation, 22 Dec 2026) |
| `nurse-computer-station.webp` | Healthcare staff member at a computer | Hospital & Pharmacy technology section | https://images.unsplash.com/photo-1741707041270-e51118f9553d |
| `doctors-computer-discussion.webp` | Two clinicians discussing at a computer | Hospital & Pharmacy call-to-action band | https://images.unsplash.com/photo-1666214280465-a40313304801 |
| `distribution-centre-totes.webp` | Distribution centre with racking and picking totes | Warehouse & Inventory banner | https://unsplash.com/photos/sczNLg6rrhQ |
| `pharmaceutical-warehouse-team.webp` | Warehouse team discussing an order between shelves of boxed healthcare products (AI-generated) | Warehouse & Inventory overview | Supplied by MedihubX (AI-generated with ChatGPT image generation, 22 Dec 2026) |
| `warehouse-scanning-shelf.webp` | Worker in a hard hat handling a carton on racking | Warehouse & Inventory technology section | https://images.unsplash.com/photo-1709803857195-dbd9eb6dc4bf |
| `warehouse-totes-aisles.webp` | Warehouse aisles with picking totes | Warehouse & Inventory call-to-action band | https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d |
| `about-team-meeting.webp` | Business team in discussion at a meeting table | About banner | https://images.unsplash.com/photo-1758518731706-be5d5230e5a5 |
| `team-workshop-table.webp` | Colleagues working at a meeting table | About: business philosophy | https://images.unsplash.com/photo-1521737604893-d14cc237f11d |
| `operations-clipboard-review.webp` | Manager reviewing a clipboard | About: operational technology approach | https://images.unsplash.com/photo-1758876020343-c8c2add9d527 |
| `team-office-discussion.webp` | Team discussion in an office | About call-to-action band | https://images.unsplash.com/photo-1568992687947-868a62a9f521 |
| `order-processing-tablet.webp` | Two people checking stock on a tablet beside shelves | Technology Platform banner | https://unsplash.com/photos/r--jcbaXgek |
| `clinician-workstation.webp` | Healthcare staff member at several screens | Technology Platform section | https://images.unsplash.com/photo-1599045118108-bf9954418b76 |
| `video-call-meeting.webp` | Person on a video call at a laptop | Technology Platform call-to-action band | https://images.unsplash.com/photo-1616587226960-4a03badbe8bf |
| `products-medicines.webp` | Unbranded blister packs | Products banner | https://unsplash.com/photos/RS0-h_pyByk |
| `partners-handshake.webp` | Two business partners shaking hands at a table | Supply Partners banner | https://images.unsplash.com/photo-1758519288905-38b7b00c1023 |
| `partners-manufacturing.webp` | Industrial machinery in a facility | Supply Partners section | https://unsplash.com/photos/K-AGcjpmU-c |
| `hero-warehouse.webp` | Warehouse shelving with cartons | Insights banner | https://unsplash.com/photos/jcav1COVvOc |
| `contact-support-team-india.webp` | Indian support team members wearing headsets (replaced the earlier support-team photo on 22 Dec 2026 for Indian-market relevance) | Contact banner | https://unsplash.com/photos/mHusyBu4bxM (photo by Charanjeet Dhiman) |
| `pallet-stacks.webp` | Stacked shipping pallets | Placeholder article: pharmaceutical distribution | https://images.unsplash.com/photo-1631630935045-bcf9f5872335 |
| `pharmacy-shelf-bottles.webp` | Medicine bottles, out of focus | Placeholder article: pharmacy replenishment | https://images.unsplash.com/photo-1586015555751-63bb77f4322a |
| `clinic-staff-documents.webp` | Clinic staff reviewing documents | Placeholder article: institutional procurement | https://images.unsplash.com/photo-1606318313647-137d1f3b4d3c |
| `warehouse-racking-cartons.webp` | Racking with palletised cartons | Placeholder article: healthcare warehouse | https://images.unsplash.com/photo-1587293852726-70cdb56c2866 |
| `stock-checklist.webp` | Hand ticking a checklist | Placeholder article: stock records | https://images.unsplash.com/photo-1768055105012-4c53791b2877 |
| `medical-supplies-flatlay.webp` | Stethoscope, tablets and plasters | Placeholder article: medical consumables | https://images.unsplash.com/photo-1603398938378-e54eab446dde |
| `warehouse-computer-desk.webp` | Warehouse staff member at a computer | Placeholder article: technology | https://images.unsplash.com/photo-1742203103007-8b79bdede0f8 |
| `pattern-network.svg`, `pattern-cross.svg` | Brand-colour patterns | Section backgrounds | Original artwork created for this project |

**Removed in the pharmaceutical repositioning:** all data center, server, network-cable, circuit-board, code and generic training or meeting photos, because they don't fit a pharmaceutical distribution company.

Photos were rejected if they showed real drug brand names, product logos or
identifiable patients, or if they were in portrait orientation. A delivery-van photo was rejected because it showed retailer logos. The site uses no photo that implies MedihubX operates its own delivery fleet.

## Service-area photos (`areas/`, added 22 Dec 2026)

Real photographs of each place (no stock "people" photos), used as the banner of the matching `/service-areas` page. Each city photo also appears as the thumbnail of that city's card on the `/service-areas` hub, which is the only intended repeat (like article cards on Insights). Every banner shows a photo credit in its corner; the CC BY-SA credit for Jalgaon is required by its licence.

| File | Shows | Used on | Source | Licence |
|---|---|---|---|---|
| `areas/maharashtra-sahyadri-mountains.webp` | Sahyadri (Western Ghats) mountains | `/service-areas` banner | https://unsplash.com/photos/4-IlbZOpJYQ (Dnyanesh Baravkar) | Unsplash License |
| `areas/pune-pimpri-chinchwad-aerial.webp` | Aerial view of Undri, Pune | Pune & Pimpri-Chinchwad page | https://unsplash.com/photos/RrW14fURYYY (Zoshua Colah) | Unsplash License |
| `areas/ahilyanagar-historic-tomb.webp` | Historic octagonal monument, Ahmednagar | Ahilyanagar page | https://unsplash.com/photos/rK70RElqjos (Rahul Anand) | Unsplash License |
| `areas/nashik-godavari-ghats.webp` | Godavari ghats and temples, Nashik | Nashik page | https://unsplash.com/photos/LO0KOsgTEA0 (Rishu Bhosale) | Unsplash License |
| `areas/dhule-hill-fort.webp` | Hill fort walls, Dhule | Dhule & Nandurbar page | https://unsplash.com/photos/QOs1b4G4s2o (Amey More) | Unsplash License |
| `areas/jalgaon-railway-line.webp` | Railway line at Jalgaon | Jalgaon page | https://commons.wikimedia.org/wiki/File:Railway_track_at_Jalgaon_2.jpg (abhiriksh) | CC BY-SA 3.0, credit shown on page; the resized file is shared under the same licence |
| `areas/kolhapur-palace-clock-tower.webp` | Historic palace with clock tower, Kolhapur | Kolhapur page | https://unsplash.com/photos/9k_9hT_zcUQ (Sanket Patil) | Unsplash License |
| `areas/satara-hillside-wildflowers.webp` | Wildflowers on a hillside, Satara | Satara page | https://unsplash.com/photos/g4qRTpSp2Wc (Prathamesh More) | Unsplash License |
| `areas/sangli-ganpati-temple.webp` | Ganpati temple entrance, Sangli | Sangli page | Wikimedia Commons, "गणपती मंदिर सांगली२.jpg" (Dhondudagde) | CC0 (public domain) |

Locations were checked against each photo's own location data on Unsplash, or its Commons file page. Rejected: Pune Metro and Hinjewadi images from a marketing agency that require a backlink and appear AI-generated. Nandurbar has no suitable free photo; the Dhule & Nandurbar page uses the Dhule fort.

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
| `products/sterilisation-pouches.webp` | Surgical instruments in sterilisation pouches (pouch brand marks blurred) | Sample sterilisation pouches | https://images.unsplash.com/photo-1643386106349-e2c48b90d1ec |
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

## Product catalog pack photos

`public/images/catalog/*.webp` (515 files): real pack photos cropped from the Psychocare product and
cardiac-diabetic brochures supplied to MedihubX. The owner confirmed permission to list these products.
The `products/*` stock photos above belonged to the old sample products and are no longer shown.

`public/images/categories/*.svg` (19 files): original illustrations drawn for MedihubX, one per catalog category.
