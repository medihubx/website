import type { ServiceLocation } from "@/content/locations";

/**
 * Content for the Maharashtra service-area pages. Facts researched on 22 Dec 2026 from official
 * Government of Maharashtra, FDA Maharashtra, DMER and institution websites (see SEO/MAHARASHTRA-SEO.md).
 * Do not add distances, delivery times, local premises or customer names.
 */

const SRC = {
  districts: { label: "Government of Maharashtra, Districts", href: "https://www.maharashtra.gov.in/Site/1529/Districts" },
  fda: { label: "FDA Maharashtra, Directory", href: "https://fda.maharashtra.gov.in/directory/" },
  dmer: { label: "DMER Maharashtra", href: "https://dmer.maharashtra.gov.in/" },
} as const;

export const locationData: ServiceLocation[] = [
  {
    slug: "pune-pimpri-chinchwad",
    name: "Pune & Pimpri-Chinchwad",
    alsoKnownAs: ["PCMC", "Pimpri Chinchwad"],
    region: "western",
    division: "Pune",
    cities: ["Pune", "Pimpri-Chinchwad"],
    points: [{ label: "Pune · Pimpri-Chinchwad", lat: 18.58, lng: 73.83, labelSide: "right" }],
    seo: {
      title: "Pharma Distributors in Pune & Pimpri-Chinchwad",
      description:
        "B2B pharmaceutical distributor in Kasarwadi, Pimpri-Chinchwad, coordinating medicine and medical consumables supply for Pune hospitals, pharmacies and clinics.",
    },
    keywords: {
      primary: "pharma distributors in pune",
      secondary: [
        "pharmaceutical distributors in pimpri chinchwad",
        "medicine wholesalers in pune",
        "wholesale medicine distributors in pune",
        "medical consumables wholesaler in pimpri chinchwad",
        "surgical distributors in pune",
      ],
    },
    title: "Pharmaceutical distribution in Pune and Pimpri-Chinchwad",
    lead: "MedihubX is based in Kasarwadi, Pimpri-Chinchwad. From here we coordinate medicine, medical consumable and surgical supply for hospitals, pharmacies, clinics and institutions across Pune and PCMC.",
    context: [
      "Our office is near Nashik Phata metro station, so the operations team works close to buyers in Pimpri, Chinchwad, Bhosari, Akurdi and the wider Pune city area.",
      "Buyers here range from pharmacies placing frequent top-up orders to hospitals and nursing homes with planned monthly requirements. MedihubX records each order in its own web-based application, so stock, allocation and dispatch are coordinated from one place.",
    ],
    summary: "Our home market. Office in Kasarwadi, Pimpri-Chinchwad, with orders coordinated locally.",
    image: {
      src: "/images/areas/pune-pimpri-chinchwad-aerial.webp",
      alt: "Aerial view of residential buildings in Undri, Pune",
      position: "center 45%",
      credit: {
        caption: "Undri, Pune",
        author: "Zoshua Colah",
        href: "https://unsplash.com/photos/RrW14fURYYY",
        license: "Unsplash License",
        licenseHref: "https://unsplash.com/license",
      },
    },
    facts: [
      { label: "District", value: "Pune district. Pimpri-Chinchwad is a municipal corporation within it.", source: SRC.districts },
      { label: "Revenue division", value: "Pune division", source: SRC.districts },
      { label: "FDA Maharashtra office", value: "Joint Commissioner, Pune Division, Aundh, Pune", source: SRC.fda },
      { label: "Government medical colleges", value: "B. J. Government Medical College, Pune; Government Medical College, Baramati", source: SRC.dmer },
      {
        label: "MedihubX office",
        value: "Office no. 509, 5th floor, A-Building, Gera Imperium Gateway, near Nashik Phata metro station, Kasarwadi, Pimpri-Chinchwad, Pune 411034",
      },
    ],
    focus: {
      pharma: "Regular medicine supply for retail pharmacies and hospital pharmacies across Pune and PCMC, confirmed item by item.",
      medical: "Medical consumables and surgical supplies for clinics, nursing homes and hospital wards, confirmed for each order.",
      hospitals: "Planned procurement for hospitals and nursing homes, with requirements recorded and orders followed in our application.",
      warehouse: "Stock records and order allocation handled by our Pimpri-Chinchwad team for local buyers.",
    },
    faqs: [
      {
        question: "Where is MedihubX located in Pune?",
        answer:
          "Office no. 509, 5th floor, A-Building, Gera Imperium Gateway, near Nashik Phata metro station, Kasarwadi, Pimpri-Chinchwad, Pune 411034.",
      },
      {
        question: "Does MedihubX supply Pune city as well as Pimpri-Chinchwad?",
        answer: "Yes. Both are our home market. Send your requirements and delivery address, and we will confirm availability and dispatch arrangements.",
      },
      {
        question: "Who supplies medical consumables wholesale in Pimpri-Chinchwad?",
        answer:
          "MedihubX coordinates wholesale supply of medical consumables and surgical supplies to hospitals, clinics and pharmacies in Pimpri-Chinchwad from its Kasarwadi office. Availability is confirmed for each inquiry.",
      },
      {
        question: "Is MedihubX a retail medical store?",
        answer:
          "No. MedihubX is a B2B distribution company. We do not sell to patients or the public; we work with pharmacies, hospitals, clinics and healthcare institutions.",
      },
    ],
  },
  {
    slug: "ahilyanagar",
    name: "Ahilyanagar",
    alsoKnownAs: ["Ahmednagar"],
    region: "north",
    division: "Nashik",
    cities: ["Ahilyanagar"],
    points: [{ label: "Ahilyanagar", lat: 19.09, lng: 74.74, labelSide: "right" }],
    seo: {
      title: "Pharma Distributors in Ahilyanagar (Ahmednagar)",
      description:
        "MedihubX coordinates B2B medicine and medical supply for hospitals and pharmacies in Ahilyanagar (Ahmednagar) district from its Pune office. Send an inquiry.",
    },
    keywords: {
      primary: "pharma distributors in ahmednagar",
      secondary: [
        "pharmaceutical distributors in ahmednagar maharashtra",
        "medicine distributors in ahmednagar maharashtra",
        "surgical distributors in ahmednagar",
        "medical agency in ahmednagar maharashtra",
      ],
    },
    title: "Pharmaceutical distribution in Ahilyanagar (Ahmednagar)",
    lead: "MedihubX works with hospitals, pharmacies and clinics in Ahilyanagar district, coordinating medicine and medical supply from our office in Pimpri-Chinchwad, Pune.",
    context: [
      "Ahilyanagar is the official name of the city and district formerly called Ahmednagar, and it is the name the Government of Maharashtra now uses. Many buyers and suppliers still search under the old name, so we use both on this page.",
      "The district is part of the Nashik revenue division. For buyers here, MedihubX coordinates orders from Pune and agrees dispatch arrangements for each order, rather than promising fixed delivery schedules.",
    ],
    summary: "Formerly Ahmednagar. Nashik division, with supply coordinated from Pune.",
    image: {
      src: "/images/areas/ahilyanagar-historic-tomb.webp",
      alt: "Historic octagonal stone monument near Ahilyanagar at sunset",
      position: "center 40%",
      credit: {
        caption: "Historic monument, Ahilyanagar",
        author: "Rahul Anand",
        href: "https://unsplash.com/photos/rK70RElqjos",
        license: "Unsplash License",
        licenseHref: "https://unsplash.com/license",
      },
    },
    facts: [
      { label: "District", value: "Ahilyanagar (formerly Ahmednagar)", source: SRC.districts },
      { label: "Revenue division", value: "Nashik division", source: SRC.districts },
      { label: "FDA Maharashtra office", value: "Assistant Commissioner (District), Ahilyanagar, Savedi (Nashik Division)", source: SRC.fda },
    ],
    focus: {
      pharma: "Medicine supply for pharmacies and hospital pharmacies across the district, with each item confirmed before supply.",
      medical: "Consumables and surgical supplies for nursing homes and clinics in district towns, planned around regular orders.",
      hospitals: "Recorded requirements for hospitals that want one organised supply partner instead of many small suppliers.",
      warehouse: "Stock allocated and dispatch coordinated from Pune against each confirmed Ahilyanagar order.",
    },
    faqs: [
      {
        question: "Is Ahilyanagar the same as Ahmednagar?",
        answer:
          "Yes. Ahilyanagar is the new official name for Ahmednagar, and the Government of Maharashtra's district list now uses it. Inquiries under either name are welcome.",
        source: SRC.districts,
      },
      {
        question: "Does MedihubX supply towns across Ahilyanagar district?",
        answer: "Send your town and requirements with your inquiry. Supply to each location in the district is confirmed individually.",
      },
      {
        question: "How are orders for Ahilyanagar coordinated?",
        answer:
          "From our Pimpri-Chinchwad office. Requirements are confirmed in writing first, then stock and dispatch are coordinated using our web-based application.",
      },
    ],
  },
  {
    slug: "nashik",
    name: "Nashik",
    region: "north",
    division: "Nashik",
    cities: ["Nashik"],
    points: [{ label: "Nashik", lat: 20.0, lng: 73.79, labelSide: "left" }],
    seo: {
      title: "Pharma Distributors in Nashik for Hospitals",
      description:
        "MedihubX coordinates wholesale medicine, consumable and surgical supply for hospitals, pharmacies and clinics in Nashik from its Pimpri-Chinchwad office.",
    },
    keywords: {
      primary: "pharma distributors in nashik",
      secondary: [
        "wholesale pharmaceutical distributors in nashik",
        "medicine distributors in nashik",
        "medicine wholesalers in nashik",
        "surgical distributors in nashik",
        "medical agency in nashik maharashtra",
      ],
    },
    title: "Pharmaceutical distribution in Nashik",
    lead: "For hospitals, pharmacies and clinics in Nashik, MedihubX coordinates medicine and medical supply from Pune, with each order confirmed before it proceeds.",
    context: [
      "Nashik is the headquarters of the Nashik revenue division and home to the Maharashtra University of Health Sciences (MUHS), established by the state government in 1998.",
      "Public healthcare in the district runs well beyond the city: the District Civil Surgeon's network includes rural and sub-district hospitals across Nashik district. MedihubX works with buyers who want one organised partner for regular and planned requirements.",
    ],
    summary: "Nashik division headquarters and home of MUHS. Planned and regular supply from Pune.",
    image: {
      src: "/images/areas/nashik-godavari-ghats.webp",
      alt: "Ghats and temples along the Godavari river in Nashik",
      position: "center 55%",
      credit: {
        caption: "Godavari ghats, Nashik",
        author: "Rishu Bhosale",
        href: "https://unsplash.com/photos/LO0KOsgTEA0",
        license: "Unsplash License",
        licenseHref: "https://unsplash.com/license",
      },
    },
    facts: [
      { label: "District", value: "Nashik", source: SRC.districts },
      { label: "Revenue division", value: "Nashik division (headquarters)", source: SRC.districts },
      { label: "FDA Maharashtra office", value: "Joint Commissioner, Nashik Division, Udyog Bhavan, Trimbak Road, Nashik", source: SRC.fda },
      {
        label: "Health sciences university",
        value: "Maharashtra University of Health Sciences, Nashik, established 3 June 1998",
        source: {
          label: "Ministry of Education",
          href: "https://education.gov.in/sites/upload_files/mhrd/files/ebook/universirt-compendium/maharastra/Maharashtra-University-of-Health-Sciences-Nashik.pdf",
        },
      },
      {
        label: "District public hospitals",
        value: "1 general hospital, 1 women's hospital, 6 sub-district hospitals and 23 rural hospitals under the District Civil Surgeon",
        source: { label: "Nashik district", href: "https://nashik.gov.in/en/district-civil-surgeon-office-nashik/" },
      },
    ],
    focus: {
      pharma: "Wholesale medicine supply for Nashik pharmacies and hospital pharmacies, confirmed item by item.",
      medical: "Surgical supplies and consumables for hospitals and nursing homes, coordinated together with medicines.",
      hospitals: "Planned monthly requirements from hospitals, recorded so availability can be confirmed in advance.",
      warehouse: "Stock allocation and dispatch to Nashik coordinated from our Pune office.",
    },
    faqs: [
      {
        question: "Who are the wholesale pharmaceutical distributors serving Nashik?",
        answer:
          "Nashik is served by many local wholesalers and medical agencies. MedihubX is a Pune-based B2B distribution company that coordinates supply to Nashik hospitals, pharmacies and clinics. Send an inquiry to check what we can supply.",
      },
      {
        question: "Does MedihubX have a warehouse in Nashik?",
        answer: "No. Supply to Nashik is coordinated from our Pimpri-Chinchwad office, with dispatch arranged for each order.",
      },
      {
        question: "Can Nashik hospitals send planned monthly requirements?",
        answer: "Yes. A planned requirement list helps us confirm availability in advance and coordinate supply against an agreed schedule.",
      },
    ],
  },
  {
    slug: "dhule-nandurbar",
    name: "Dhule & Nandurbar",
    region: "north",
    division: "Nashik",
    cities: ["Dhule", "Nandurbar"],
    points: [
      { label: "Dhule", lat: 20.9, lng: 74.77, labelSide: "right" },
      { label: "Nandurbar", lat: 21.37, lng: 74.24, labelSide: "left" },
    ],
    seo: {
      title: "Pharma Distributors in Dhule & Nandurbar",
      description:
        "MedihubX coordinates B2B medicine and medical supply for hospitals, pharmacies and clinics in Dhule and Nandurbar districts, Khandesh, from its Pune office.",
    },
    keywords: {
      primary: "pharma distributors in dhule",
      secondary: ["surgical distributors in dhule", "pharma distributors in nandurbar", "medicine distributors in nandurbar"],
    },
    title: "Pharmaceutical distribution in Dhule and Nandurbar",
    lead: "MedihubX supports hospitals, pharmacies and clinics in the neighbouring Khandesh districts of Dhule and Nandurbar, coordinating supply from Pimpri-Chinchwad, Pune.",
    context: [
      "Dhule and Nandurbar are neighbouring districts in the Nashik revenue division, each with its own FDA Maharashtra district office and government medical college. We cover them on one page because the way we work with buyers is the same in both.",
      "For buyers in smaller towns, regular planned orders are usually easier to coordinate than frequent small ones. Tell us how often you order and we will confirm what is practical for your location.",
    ],
    summary: "Neighbouring Khandesh districts in the Nashik division, served through planned orders.",
    image: {
      src: "/images/areas/dhule-hill-fort.webp",
      alt: "Stone fort walls on a green hilltop in Dhule district",
      position: "center 40%",
      credit: {
        caption: "Hill fort, Dhule district",
        author: "Amey More",
        href: "https://unsplash.com/photos/QOs1b4G4s2o",
        license: "Unsplash License",
        licenseHref: "https://unsplash.com/license",
      },
    },
    facts: [
      { label: "Districts", value: "Dhule and Nandurbar", source: SRC.districts },
      { label: "Revenue division", value: "Nashik division", source: SRC.districts },
      {
        label: "FDA Maharashtra offices",
        value: "Assistant Commissioner (District), Dhule, Station Road; Assistant Commissioner (District), Nandurbar, Sakri Road",
        source: SRC.fda,
      },
      { label: "Government medical college, Dhule", value: "Shri Bhausaheb Hire Government Medical College, Dhule", source: SRC.dmer },
      {
        label: "Government medical college, Nandurbar",
        value: "Jannayak Birsa Munda Government Medical College and Hospital, Nandurbar",
        source: { label: "GMC Nandurbar", href: "https://gmcnandurbar.com/" },
      },
    ],
    focus: {
      pharma: "Medicine supply for pharmacies in Dhule, Nandurbar and district towns, planned around regular orders.",
      medical: "Consumables and surgical supplies for clinics and hospitals, combined with medicines in one order where possible.",
      hospitals: "Recorded requirements for hospitals and nursing homes, with availability confirmed before supply.",
      warehouse: "Consolidated stock allocation and dispatch coordinated from Pune.",
    },
    faqs: [
      {
        question: "Does MedihubX supply Nandurbar as well as Dhule?",
        answer: "Yes. Both districts are in our focus market. Supply to a specific town is confirmed for each inquiry.",
      },
      {
        question: "How should a pharmacy in Dhule or Nandurbar plan orders with MedihubX?",
        answer:
          "Share your usual products and how often you order. Planned, consolidated orders help us confirm availability and agree practical dispatch arrangements.",
      },
      {
        question: "Which FDA office covers Dhule and Nandurbar?",
        answer: "FDA Maharashtra regulates drugs in the state. Both districts have an Assistant Commissioner (District) office under its Nashik Division.",
        source: SRC.fda,
      },
    ],
  },
  {
    slug: "jalgaon",
    name: "Jalgaon",
    region: "north",
    division: "Nashik",
    cities: ["Jalgaon"],
    points: [{ label: "Jalgaon", lat: 21.0, lng: 75.56, labelSide: "right" }],
    seo: {
      title: "Pharma Distributors in Jalgaon, Khandesh",
      description:
        "MedihubX coordinates wholesale medicine and medical supply for hospitals, pharmacies and clinics in Jalgaon district from Pune, confirmed for each inquiry.",
    },
    keywords: {
      primary: "pharma distributors in jalgaon",
      secondary: ["medical distributors in jalgaon", "wholesale medical in jalgaon", "surgical distributors in jalgaon", "medical agency in jalgaon maharashtra"],
    },
    title: "Pharmaceutical distribution in Jalgaon",
    lead: "MedihubX works with hospitals, pharmacies and clinics in Jalgaon district, coordinating medicine, consumable and surgical supply from our Pune office.",
    context: [
      "Jalgaon is the easternmost of our focus markets and part of the Nashik revenue division. Government Medical College and Hospital, Jalgaon, is one of the district's public institutions.",
      "Buyers in Jalgaon often call their suppliers \"medical agencies\". MedihubX works as a wholesale supplier in the same way, confirming items, documents and terms before supply, and records orders and stock in its own web-based application.",
    ],
    summary: "Easternmost focus market in Khandesh. Wholesale supply coordinated from Pune.",
    image: {
      src: "/images/areas/jalgaon-railway-line.webp",
      alt: "Electrified railway line near Jalgaon",
      position: "center 60%",
      credit: {
        caption: "Railway line at Jalgaon",
        author: "abhiriksh",
        href: "https://commons.wikimedia.org/wiki/File:Railway_track_at_Jalgaon_2.jpg",
        license: "CC BY-SA 3.0",
        licenseHref: "https://creativecommons.org/licenses/by-sa/3.0/",
      },
    },
    facts: [
      { label: "District", value: "Jalgaon", source: SRC.districts },
      { label: "Revenue division", value: "Nashik division", source: SRC.districts },
      { label: "FDA Maharashtra office", value: "Assistant Commissioner (District), Jalgaon, Mahabal Road (Nashik Division)", source: SRC.fda },
      {
        label: "Government medical college",
        value: "Government Medical College and Hospital, Jalgaon",
        source: { label: "GMC Jalgaon", href: "https://gmcjalgaon.org" },
      },
    ],
    focus: {
      pharma: "Wholesale medicine supply for Jalgaon pharmacies, with items, documents and terms confirmed first.",
      medical: "Surgical supplies and consumables for hospitals and clinics, raised in the same inquiry as medicines.",
      hospitals: "Requirement lists from hospitals and nursing homes, recorded and followed until supply is completed.",
      warehouse: "Stock allocated in Pune against confirmed Jalgaon orders, with dispatch arranged per order.",
    },
    faqs: [
      {
        question: "Where can pharmacies in Jalgaon buy medicines wholesale?",
        answer:
          "From licensed wholesalers and distributors. MedihubX is one option: send your requirement list and we will confirm what we can supply to your Jalgaon address.",
      },
      {
        question: "Does MedihubX supply towns outside Jalgaon city?",
        answer: "Include the town name in your inquiry. Supply to each location in the district is confirmed individually.",
      },
      {
        question: "What does a pharmacy need to buy medicines from a distributor?",
        answer: "A valid drug licence for its premises. MedihubX asks for licence details before supplying regulated medicines.",
      },
    ],
  },
  {
    slug: "kolhapur",
    name: "Kolhapur",
    region: "western",
    division: "Pune",
    cities: ["Kolhapur"],
    points: [{ label: "Kolhapur", lat: 16.7, lng: 74.24, labelSide: "left" }],
    seo: {
      title: "Pharma Distributors in Kolhapur, Maharashtra",
      description:
        "B2B medicine, consumable and surgical supply for hospitals, pharmacies and clinics in Kolhapur, coordinated by MedihubX from Pune. Send your requirements.",
    },
    keywords: {
      primary: "pharma distributors in kolhapur",
      secondary: [
        "pharma distributors in kolhapur maharashtra",
        "medicine distributors in kolhapur",
        "medical distributors in kolhapur",
        "surgical distributors in kolhapur",
        "wholesale medical store in kolhapur",
      ],
    },
    title: "Pharmaceutical distribution in Kolhapur",
    lead: "MedihubX supports hospitals, pharmacies and clinics in Kolhapur district with coordinated medicine and medical supply from our office in Pimpri-Chinchwad, Pune.",
    context: [
      "Kolhapur is the southernmost of our focus markets, in the Pune revenue division with Satara and Sangli. Rajarshi Chhatrapati Shahu Maharaj Government Medical College is among the district's public institutions.",
      "Buyers who need surgical items as well as medicines can raise both in one inquiry. MedihubX coordinates pharmaceutical and medical-surgical supply together.",
    ],
    summary: "Southernmost focus market. Medicines and surgical supplies coordinated together.",
    image: {
      src: "/images/areas/kolhapur-palace-clock-tower.webp",
      alt: "Historic stone palace with a clock tower in Kolhapur",
      position: "center 35%",
      credit: {
        caption: "Historic palace, Kolhapur",
        author: "Sanket Patil",
        href: "https://unsplash.com/photos/9k_9hT_zcUQ",
        license: "Unsplash License",
        licenseHref: "https://unsplash.com/license",
      },
    },
    facts: [
      { label: "District", value: "Kolhapur", source: SRC.districts },
      { label: "Revenue division", value: "Pune division", source: SRC.districts },
      { label: "FDA Maharashtra office", value: "Assistant Commissioner (District), Kolhapur, Subhash Road (Pune Division)", source: SRC.fda },
      { label: "Government medical college", value: "Rajarshi Chhatrapati Shahu Maharaj Government Medical College, Kolhapur", source: SRC.dmer },
    ],
    focus: {
      pharma: "Medicine supply for Kolhapur pharmacies and hospital pharmacies, confirmed before dispatch.",
      medical: "Surgical items and consumables for hospitals, nursing homes and clinics, alongside medicines.",
      hospitals: "One point of coordination for hospitals that buy across medicines, consumables and surgical goods.",
      warehouse: "Orders recorded and stock allocated in Pune, with dispatch to Kolhapur agreed per order.",
    },
    faqs: [
      {
        question: "Who supplies surgical items to hospitals in Kolhapur?",
        answer:
          "Kolhapur has several surgical dealers and distributors. MedihubX coordinates surgical supplies and consumables together with medicines, so a hospital can manage both through one partner. Availability is confirmed for each inquiry.",
      },
      {
        question: "Does MedihubX work with nursing homes and clinics in Kolhapur?",
        answer: "Yes. MedihubX works with hospitals, nursing homes, clinics and pharmacies. Tell us your organisation type in your inquiry.",
      },
      {
        question: "How is supply to Kolhapur arranged?",
        answer: "Orders are coordinated from our Pimpri-Chinchwad office, and dispatch arrangements are agreed for each order.",
      },
    ],
  },
  {
    slug: "satara",
    name: "Satara",
    region: "western",
    division: "Pune",
    cities: ["Satara"],
    points: [{ label: "Satara", lat: 17.68, lng: 74.0, labelSide: "right" }],
    seo: {
      title: "Pharma Distributors in Satara District",
      description:
        "MedihubX coordinates medicine and medical supply for hospitals, pharmacies and clinics in Satara district from Pimpri-Chinchwad. Supply confirmed per inquiry.",
    },
    keywords: {
      primary: "pharma distributors in satara",
      secondary: ["medicine distributors in satara", "medical distributors in satara", "surgical distributors in satara"],
    },
    title: "Pharmaceutical distribution in Satara",
    lead: "Hospitals, pharmacies and clinics in Satara district can source medicines, consumables and surgical supplies through MedihubX, coordinated from our Pune office.",
    context: [
      "Satara lies between Pune and Kolhapur in the Pune revenue division. The Chhatrapati Sambhaji Maharaj Government Medical College and Hospital, Satara, was established in 2021.",
      "Many buyers in Satara district are in towns rather than the district headquarters. Include your town in your inquiry so we can confirm what is practical.",
    ],
    summary: "Between Pune and Kolhapur. Supply to district towns confirmed per inquiry.",
    image: {
      src: "/images/areas/satara-hillside-wildflowers.webp",
      alt: "Yellow wildflowers on a hillside overlooking green valleys in Satara district",
      position: "center 60%",
      credit: {
        caption: "Hillside near Satara",
        author: "Prathamesh More",
        href: "https://unsplash.com/photos/g4qRTpSp2Wc",
        license: "Unsplash License",
        licenseHref: "https://unsplash.com/license",
      },
    },
    facts: [
      { label: "District", value: "Satara", source: SRC.districts },
      { label: "Revenue division", value: "Pune division", source: SRC.districts },
      { label: "FDA Maharashtra office", value: "Assistant Commissioner (District), Satara, Sadar Bazar (Pune Division)", source: SRC.fda },
      {
        label: "Government medical college",
        value: "Chhatrapati Sambhaji Maharaj Government Medical College and Hospital, Satara (established 2021)",
        source: { label: "GMC Satara", href: "https://gmcsatara.org/about" },
      },
    ],
    focus: {
      pharma: "Medicine supply for pharmacies in Satara and district towns, with availability confirmed per inquiry.",
      medical: "Consumables and surgical supplies for clinics and nursing homes across the district.",
      hospitals: "Purchase-department requirements recorded and coordinated through to supply.",
      warehouse: "Stock and dispatch for Satara orders coordinated from our Pune office.",
    },
    faqs: [
      {
        question: "Which pharma distributors supply Satara district?",
        answer:
          "Satara is served by local wholesalers as well as distributors based in Pune. MedihubX is a Pune-based B2B distributor: send an inquiry to check whether we can supply your requirements.",
      },
      {
        question: "Does MedihubX supply towns across Satara district?",
        answer: "Supply to each town is confirmed for each inquiry. Include your town and delivery address when you write to us.",
      },
      {
        question: "What should a Satara hospital include in a supply inquiry?",
        answer: "The products or categories needed, approximate quantities, how often you order, your delivery address and a purchase-department contact.",
      },
    ],
  },
  {
    slug: "sangli",
    name: "Sangli",
    alsoKnownAs: ["Sangli-Miraj"],
    region: "western",
    division: "Pune",
    cities: ["Sangli", "Miraj"],
    points: [{ label: "Sangli", lat: 16.85, lng: 74.58, labelSide: "right" }],
    seo: {
      title: "Pharma Distributors in Sangli & Miraj",
      description:
        "MedihubX coordinates B2B medicine, consumable and surgical supply for hospitals, pharmacies and clinics in Sangli and Miraj, from its office in Pune.",
    },
    keywords: {
      primary: "pharma distributors in sangli",
      secondary: ["medicine distributors in sangli", "medical distributors in sangli", "wholesale medical in sangli", "surgical dealers in sangli"],
    },
    title: "Pharmaceutical distribution in Sangli and Miraj",
    lead: "MedihubX works with hospitals, pharmacies and clinics in Sangli district, including Miraj, coordinating medicine and medical supply from Pimpri-Chinchwad, Pune.",
    context: [
      "Sangli district includes Miraj, home to the Government Medical College, Miraj, which started teaching in 1962–63 and is attached to government hospitals in both Sangli and Miraj.",
      "Hospitals and pharmacies here buy across medicines, consumables and surgical goods. MedihubX records each requirement in its web-based application so supply can be coordinated against it.",
    ],
    summary: "Sangli and Miraj, with medicines, consumables and surgical goods coordinated together.",
    image: {
      src: "/images/areas/sangli-ganpati-temple.webp",
      alt: "Entrance of the Ganpati temple in Sangli",
      position: "center 45%",
      credit: {
        caption: "Ganpati temple, Sangli",
        author: "Dhondudagde",
        href: "https://commons.wikimedia.org/wiki/File:%E0%A4%97%E0%A4%A3%E0%A4%AA%E0%A4%A4%E0%A5%80_%E0%A4%AE%E0%A4%82%E0%A4%A6%E0%A4%BF%E0%A4%B0_%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%97%E0%A4%B2%E0%A5%80%E0%A5%A8.jpg",
        license: "CC0 (public domain)",
        licenseHref: "https://creativecommons.org/publicdomain/zero/1.0/",
      },
    },
    facts: [
      { label: "District", value: "Sangli (including Miraj)", source: SRC.districts },
      { label: "Revenue division", value: "Pune division", source: SRC.districts },
      { label: "FDA Maharashtra office", value: "Assistant Commissioner (District), Sangli, Vijaynagar (Pune Division)", source: SRC.fda },
      {
        label: "Government medical college",
        value: "Government Medical College, Miraj (since 1962–63), with government hospitals in Sangli and Miraj",
        source: { label: "GMC Miraj", href: "https://www.gmcmiraj.edu.in/" },
      },
    ],
    focus: {
      pharma: "Medicine supply for pharmacies in Sangli and Miraj, confirmed item by item.",
      medical: "Surgical goods and consumables for hospitals and clinics, coordinated with medicines.",
      hospitals: "Recorded requirements for hospitals and nursing homes, with supply coordinated against them.",
      warehouse: "Stock allocation and dispatch for Sangli district orders coordinated from Pune.",
    },
    faqs: [
      {
        question: "Who are the surgical dealers serving Sangli?",
        answer:
          "Sangli has local surgical dealers and distributors. MedihubX coordinates surgical supplies and consumables alongside medicines for hospitals and clinics in Sangli and Miraj. Availability is confirmed for each inquiry.",
      },
      {
        question: "Does MedihubX cover Miraj as well as Sangli?",
        answer: "Yes. Both are part of Sangli district and our focus market. Include your delivery address in your inquiry.",
      },
      {
        question: "Does MedihubX have premises in Sangli?",
        answer: "No. Our only office is in Pimpri-Chinchwad, Pune. Supply to Sangli district is coordinated from there.",
      },
    ],
  },
];
