/**
 * ===========================================================================
 *  SOLUTIONS, PLATFORM & SUPPLY-CHAIN CONTENT — edit in one place
 * ===========================================================================
 *  MedihubX is a pharmaceutical distribution and healthcare supply-chain
 *  company. Its web-based application is an operational enabler, not a product
 *  sold to the public.
 *
 *  Claims policy:
 *  - No licences, approvals, certifications, coverage, delivery times, fleet,
 *    customers, partners or statistics unless verified by MedihubX.
 *  - `needsConfirmation: true` shows a "Needs confirmation" label while
 *    editorial notes are enabled — used where an activity depends on licences
 *    (e.g. drug distribution licences) the company must confirm before launch.
 *  - Platform modules and warehouse capabilities carry a `status`. Anything not
 *    "confirmed" is ALWAYS labelled on the site (even in production), so
 *    visitors are never told a feature exists before it does. Change a status to
 *    "confirmed" only after checking the live application.
 *
 *  Images are stock photos from Unsplash (see SEO/IMAGE-ASSETS.md).
 */
import type { IconName } from "@/components/Icon";
import type { InquiryType } from "@/lib/inquiry";
import type { MediaImage } from "@/lib/types";

export interface CopyPoint {
  title: string;
  body: string;
}

export interface SolutionService {
  /** In-page anchor, e.g. /solutions/medical-supplies#surgical-supplies */
  slug: string;
  title: string;
  summary: string;
  /** Who it helps and how — shown as "Business application". */
  application: string;
  highlights: string[];
  /** Feature layouts show an image; card layouts show the icon. */
  image?: MediaImage;
  icon?: IconName;
  inquiryType: InquiryType;
  needsConfirmation?: boolean;
}

/**
 * confirmed  — verified as implemented in the live application (no label shown)
 * to-confirm — described neutrally; labelled "To be confirmed"
 * proposed   — optional/roadmap capability; labelled "Proposed capability"
 */
export type CapabilityStatus = "confirmed" | "to-confirm" | "proposed";

export interface Capability {
  title: string;
  body: string;
  icon: IconName;
  status: CapabilityStatus;
}

export const capabilityStatusLabel: Record<Exclude<CapabilityStatus, "confirmed">, string> = {
  "to-confirm": "To be confirmed",
  proposed: "Proposed capability",
};

export type SolutionSlug = "pharmaceutical-distribution" | "medical-supplies" | "hospitals-pharmacies" | "warehouse-inventory";

export interface SolutionArea {
  slug: SolutionSlug;
  /** Name used in navigation, cards and breadcrumbs. */
  name: string;
  icon: IconName;
  /** One-line summary for cards and the navigation dropdown. */
  summary: string;
  meta: { title: string; description: string };
  header: { eyebrow: string; title: string; lead: string; image: string; position?: string };
  /** Image for the card on the home page. */
  cardImage: MediaImage;
  /** Image for the row on the Solutions overview page (different from the home card). */
  listImage: MediaImage;
  overview: { title: string; body: string; points: string[]; image: MediaImage };
  services: { title: string; layout: "features" | "cards"; items: SolutionService[] };
  /** Optional ordered workflow (hospital & pharmacy page). */
  workflow?: { eyebrow: string; title: string; body: string; note: string; steps: (CopyPoint & { icon: IconName })[] };
  /** How technology supports this area. */
  technology?: { title: string; body: string; points: string[]; image: MediaImage };
  /** Optional capabilities with explicit status (warehouse page). */
  capabilities?: { title: string; body: string; items: Capability[] };
  /** Product categories to link to (slugs from src/config/categories.ts). */
  categories?: string[];
  /** Regulatory/compliance note shown on the page. */
  note?: { title: string; body: string };
  cta: { title: string; body: string; label: string; inquiryType: InquiryType; image: string };
}

const photo = (file: string, alt: string, width: number, height: number): MediaImage => ({
  src: `/images/${file}.webp`,
  alt,
  width,
  height,
});

const img = {
  // Each photo below is used in one place only; see SEO/IMAGE-ASSETS.md.
  pharmaStoreroom: photo("pharmaceutical-storeroom-stock-check", "Pharmacists checking medicine stock on tablets in a well-organised pharmaceutical storeroom", 1024, 1024),
  productionLine: photo("pharma-production-line", "Bottles moving along a pharmaceutical filling line", 2000, 1334),
  containerLoading: photo("forklift-container-loading", "Forklift moving cartons from a shipping container", 2000, 1685),
  counterAdvice: photo("pharmacist-counter-advice", "Pharmacist speaking with a customer at the pharmacy counter", 2000, 1600),
  paperwork: photo("procurement-paperwork-laptop", "Two people reviewing procurement paperwork beside a laptop", 2000, 1335),
  supplierCall: photo("supplier-call-laptop", "Person on a phone call at a desk with a laptop", 2000, 1334),
  clinicDesk: photo("clinic-desk-meeting", "Clinician meeting a visitor at an office desk", 2000, 1125),
  faceMasks: photo("medical-face-masks", "Disposable face masks on a blue surface", 2000, 1475),
  surgicalHandover: photo("surgical-instruments-handover", "Gloved hands passing a surgical instrument", 2000, 1334),
  suppliesTrolley: photo("hospital-supplies-trolley", "Hospital staff member pushing a supplies trolley along a ward corridor", 2000, 1334),
  procurementMeeting: photo("procurement-meeting-table", "People taking notes at a meeting table", 2000, 1334),
  corridorNurse: photo("hospital-corridor-nurse", "Hospital staff moving equipment along a corridor", 2000, 1334),
  pharmacistShelves: photo("pharmacist-restocking-shelves", "Pharmacist arranging medicine packs on pharmacy shelves", 968, 520),
  nurseComputer: photo("nurse-computer-station", "Healthcare staff member working at a computer station", 2000, 1334),
  forkliftPallets: photo("warehouse-forklift-pallets", "Forklift carrying a pallet past racking in a warehouse", 2000, 1500),
  warehouseTeam: photo("pharmaceutical-warehouse-team", "Warehouse team members discussing an order between shelves of boxed healthcare products", 1280, 720),
  equipmentReview: photo("medical-equipment-team-review", "Healthcare professionals and a procurement manager reviewing a patient monitor", 1290, 860),
  scanningShelf: photo("warehouse-scanning-shelf", "Warehouse worker in a hard hat handling a carton on racking", 2000, 1125),
  pharmacistStockCheck: photo("pharmacist-stock-check", "Pharmacist checking a product in a pharmacy storeroom", 2000, 1334),
  consumablesFlatlay: photo("medical-consumables-flatlay", "Stethoscope, face mask and sample tubes on a white surface", 2000, 1331),
  tabletCloseup: photo("clinicians-tablet-closeup", "Clinicians reviewing information on a tablet", 2000, 1334),
  barcodeScanner: photo("wearable-barcode-scanner", "Wrist-mounted barcode scanner in use in a warehouse", 1820, 1467),
  storeroom: {
    src: "/images/pharmacy-storeroom.webp",
    alt: "Pharmaceutical storeroom with metal shelving stocked with medicine cartons",
    width: 2000,
    height: 1500,
  },
  supplies: {
    src: "/images/cta-medical-supplies.webp",
    alt: "Medical supplies including tablets, a syringe and scissors on a blue surface",
    width: 2000,
    height: 1333,
  },
  equipment: {
    src: "/images/healthcare-equipment-theatre.webp",
    alt: "Operating theatre with a surgical table, overhead lights and medical equipment",
    width: 2000,
    height: 1333,
  },
} satisfies Record<string, MediaImage>;

export const solutionAreas: SolutionArea[] = [
  {
    slug: "pharmaceutical-distribution",
    name: "Pharmaceutical Distribution",
    icon: "pill",
    summary: "Medicine sourcing, distribution coordination and supply to pharmacies and institutions.",
    meta: {
      title: "Pharmaceutical Distribution & Medicine Wholesale",
      description:
        "Pharmaceutical distribution and wholesale medicine supply for pharmacies, hospitals and healthcare institutions, coordinated by MedihubX from Pune, Maharashtra.",
    },
    header: {
      eyebrow: "Pharmaceutical Distribution",
      title: "Pharmaceutical distribution and wholesale medicine supply for trade and institutional buyers",
      lead: "MedihubX connects pharmaceutical manufacturers, suppliers and distributors with the pharmacies, hospitals and healthcare institutions that need their products, and coordinates the supply between them.",
      image: "/images/pharmacy-aisle-bright.webp",
      position: "center 40%",
    },
    cardImage: img.storeroom,
    listImage: img.pharmacistStockCheck,
    overview: {
      title: "From supplier to pharmacy shelf, coordinated by one team",
      body: "Pharmaceutical supply involves many parties, documents and handovers. MedihubX brings them together: we understand each buyer's requirements, work with suitable suppliers and coordinate the movement of stock through to the customer.",
      points: [
        "A single point of contact for pharmaceutical requirements",
        "Requirements, terms and documentation confirmed in writing",
        "Supply organised around each customer's ordering pattern",
      ],
      image: img.pharmaStoreroom,
    },
    services: {
      title: "Pharmaceutical distribution services",
      layout: "features",
      items: [
        {
          slug: "medicine-sourcing",
          title: "Pharmaceutical medicine sourcing",
          summary: "Sourcing pharmaceutical products from manufacturers and authorised distributors against each buyer's requirement list.",
          application: "For pharmacies, hospitals and institutions that want one accountable partner for recurring medicine requirements.",
          highlights: ["Requirement and product list review", "Supplier identification", "Product and pack information shared before supply"],
          image: img.productionLine,
          inquiryType: "pharmaceutical-supply",
          needsConfirmation: true,
        },
        {
          slug: "distribution-coordination",
          title: "Distribution coordination",
          summary: "Coordinating the movement of pharmaceutical stock from suppliers, through storage, to the customer.",
          application: "For buyers and suppliers who need dependable handovers between each stage of the supply chain.",
          highlights: ["Order and dispatch coordination", "Clear handover points", "Status updates to buyers"],
          image: img.containerLoading,
          inquiryType: "pharmaceutical-supply",
          needsConfirmation: true,
        },
        {
          slug: "pharmacy-supply-support",
          title: "Pharmacy supply support",
          summary: "Supporting retail and hospital pharmacies with organised, repeatable supply of the products they stock.",
          application: "For pharmacies that want simpler ordering and fewer suppliers to manage.",
          highlights: ["Consolidated ordering", "Product list maintenance", "Responsive order coordination"],
          image: img.counterAdvice,
          inquiryType: "pharmacy-supply",
        },
        {
          slug: "wholesale-procurement",
          title: "Wholesale procurement",
          summary: "Procurement of pharmaceutical products in wholesale quantities for trade customers.",
          application: "For distributors and trade buyers planning larger or regular purchases.",
          highlights: ["Volume requirement planning", "Supplier terms coordination", "Documented order confirmation"],
          image: img.paperwork,
          inquiryType: "pharmaceutical-supply",
        },
        {
          slug: "supplier-coordination",
          title: "Supplier coordination",
          summary: "Working with manufacturers and suppliers on product information, order schedules and documentation.",
          application: "For manufacturers and suppliers looking for an organised route to pharmacies and institutions.",
          highlights: ["Product information and documentation", "Order scheduling", "One coordination contact"],
          image: img.supplierCall,
          inquiryType: "partnership",
        },
        {
          slug: "institutional-medicine-supply",
          title: "Institutional medicine supply",
          summary: "Structured medicine supply for hospitals and healthcare institutions, aligned with their procurement processes.",
          application: "For hospital pharmacies and procurement teams managing formularies and scheduled requirements.",
          highlights: ["Alignment with procurement processes", "Scheduled and ad-hoc requirements", "Single point of accountability"],
          image: img.clinicDesk,
          inquiryType: "hospital-procurement",
        },
      ],
    },
    categories: ["medicines"],
    note: {
      title: "Regulated products",
      body: "Pharmaceutical activities are carried out only within the licences and authorisations MedihubX holds, and in line with the regulations that apply in each region. MedihubX does not provide medical advice, dosage information or recommendations on clinical suitability.",
    },
    cta: {
      title: "Need a dependable pharmaceutical supply partner?",
      body: "Share your product list, quantities and ordering pattern. MedihubX confirms what can be supplied and the applicable terms directly with you.",
      label: "Discuss pharmaceutical supply",
      inquiryType: "pharmaceutical-supply",
      image: "/images/pharmacy-shelf-jars.webp",
    },
  },
  {
    slug: "medical-supplies",
    name: "Medical & Surgical Supplies",
    icon: "box",
    summary: "Medical and surgical consumables, hospital consumables and healthcare equipment.",
    meta: {
      title: "Surgical Consumables & Medical Supplies Distributor",
      description:
        "Medical consumable and surgical supplies for hospitals, nursing homes and clinics in Pune and across Maharashtra, with institutional procurement support.",
    },
    header: {
      eyebrow: "Medical & Surgical Supplies",
      title: "Surgical consumables and medical supplies for hospitals and institutions",
      lead: "MedihubX supplies the consumables, surgical products and equipment that clinical departments use every day, and helps procurement teams organise how they buy them.",
      image: "/images/surgical-instrument-tray.webp",
      position: "center 55%",
    },
    cardImage: img.faceMasks,
    listImage: img.consumablesFlatlay,
    overview: {
      title: "Everyday supplies, organised procurement",
      body: "Hospitals use thousands of consumable lines across wards, theatres and departments. MedihubX helps consolidate those requirements, source suitable products and coordinate supply so that procurement is simpler to manage.",
      points: [
        "Consolidated requirement lists across departments",
        "Product specifications confirmed before supply",
        "Coordinated replenishment of recurring lines",
      ],
      image: img.equipmentReview,
    },
    services: {
      title: "Supply categories",
      layout: "features",
      items: [
        {
          slug: "medical-consumables",
          title: "Medical consumables",
          summary: "Single-use and replenishable consumables used across clinical and non-clinical departments.",
          application: "For wards, clinics and departments with steady consumption of everyday medical consumables.",
          highlights: ["Gloves, dressings and disposables", "Recurring line replenishment", "Pack and specification details"],
          image: img.supplies,
          inquiryType: "medical-supplies",
        },
        {
          slug: "surgical-supplies",
          title: "Surgical supplies",
          summary: "Surgical instruments, procedure materials and theatre consumables.",
          application: "For operating theatres and procedure rooms that depend on reliable access to surgical lines.",
          highlights: ["Surgical instruments and materials", "Procedure consumables", "Theatre supply coordination"],
          image: img.surgicalHandover,
          inquiryType: "medical-supplies",
        },
        {
          slug: "hospital-consumables",
          title: "Hospital consumables",
          summary: "General ward, housekeeping and departmental supplies used throughout a hospital.",
          application: "For hospital stores and procurement teams consolidating general supply lines.",
          highlights: ["Ward and departmental supplies", "Consolidated ordering", "Scheduled supply"],
          image: img.suppliesTrolley,
          inquiryType: "hospital-procurement",
        },
        {
          slug: "healthcare-equipment",
          title: "Healthcare equipment",
          summary: "Clinical, diagnostic and facility equipment, sourced from manufacturers and their authorised channels where offered.",
          application: "For facilities planning equipment purchases, replacements or new departments.",
          highlights: ["Requirement scoping", "Manufacturer and channel sourcing", "Delivery details coordinated"],
          image: img.equipment,
          inquiryType: "medical-supplies",
          needsConfirmation: true,
        },
        {
          slug: "institutional-procurement",
          title: "Institutional procurement support",
          summary: "Helping hospitals and institutions prepare requirements, compare options and organise purchasing.",
          application: "For procurement teams handling tenders, rate contracts or large consolidated purchases.",
          highlights: ["Requirement preparation", "Supplier and product information", "Documentation support"],
          image: img.procurementMeeting,
          inquiryType: "hospital-procurement",
        },
      ],
    },
    categories: ["surgical-supplies", "consumables", "hospital-supplies", "medical-equipment"],
    note: {
      title: "Product information",
      body: "Product details are provided by manufacturers and suppliers. MedihubX does not advise on the clinical suitability of any product. Availability, specifications and terms are confirmed for each order.",
    },
    cta: {
      title: "Planning a medical or surgical supply requirement?",
      body: "Send your item list or department requirements and MedihubX will confirm what can be supplied.",
      label: "Send a supplies inquiry",
      inquiryType: "medical-supplies",
      image: "/images/surgical-masks-closeup.webp",
    },
  },
  {
    slug: "hospitals-pharmacies",
    name: "Hospital & Pharmacy Solutions",
    icon: "hospital",
    summary: "Procurement, ordering and supply coordination for hospitals, pharmacies and institutions.",
    meta: {
      title: "Hospital Medicine Supplier & Pharmacy Supply",
      description:
        "Pharma distributor for hospitals, clinics and pharmacies in Maharashtra: procurement requests, order coordination and supply confirmation, managed from Pune.",
    },
    header: {
      eyebrow: "Hospital & Pharmacy Solutions",
      title: "Medicine and medical supply support for hospitals and pharmacies",
      lead: "A structured, transparent way to request products, confirm availability and coordinate supply — supported by MedihubX's operations team and web-based application.",
      image: "/images/hospital-clinicians-tablet.webp",
      position: "center 50%",
    },
    cardImage: img.corridorNurse,
    listImage: img.tabletCloseup,
    overview: {
      title: "Built around how healthcare buyers actually order",
      body: "Hospitals and pharmacies have different ordering patterns, approval steps and urgency. MedihubX organises supply around each customer: we capture requirements, confirm availability, coordinate with the warehouse and keep the buyer informed.",
      points: ["Clear request and confirmation steps", "One team coordinating every order", "Visibility of order progress where supported"],
      image: img.pharmacistShelves,
    },
    services: {
      title: "Who we support",
      layout: "cards",
      items: [
        {
          slug: "hospitals",
          title: "Hospitals",
          icon: "hospital",
          summary: "Medicines, consumables and supplies for hospital pharmacies, stores and departments.",
          application: "Supports formulary and department requirements, scheduled supply and urgent requests.",
          highlights: ["Department-wise requirements", "Scheduled and urgent orders", "Procurement documentation"],
          inquiryType: "hospital-procurement",
        },
        {
          slug: "pharmacies",
          title: "Pharmacies",
          icon: "store",
          summary: "Organised replenishment of the pharmaceutical and healthcare products a pharmacy stocks.",
          application: "Supports regular ordering with fewer suppliers to manage.",
          highlights: ["Product list maintenance", "Consolidated orders", "Order status updates"],
          inquiryType: "pharmacy-supply",
        },
        {
          slug: "healthcare-institutions",
          title: "Healthcare institutions",
          icon: "network",
          summary: "Clinics, diagnostic centres, nursing homes and other institutions with recurring supply needs.",
          application: "Supports structured procurement for organisations without a large purchasing team.",
          highlights: ["Requirement planning", "Consolidated supply", "Single point of contact"],
          inquiryType: "hospital-procurement",
        },
      ],
    },
    workflow: {
      eyebrow: "Business workflow",
      title: "How an order moves from requirement to supply",
      body: "Each customer's process is agreed with them. The steps below show the typical stages MedihubX coordinates.",
      note: "An overview of the business model — not a commitment that every order follows identical steps or timelines.",
      steps: [
        { title: "Product requirements", body: "The hospital or pharmacy shares the products, specifications and quantities it needs.", icon: "clipboard" },
        { title: "Procurement request", body: "Requirements are captured as a procurement request, with any approvals the customer needs.", icon: "pill" },
        { title: "Order coordination", body: "MedihubX reviews the request, confirms products and agrees terms with the customer.", icon: "handshake" },
        { title: "Stock availability confirmation", body: "Availability is confirmed against warehouse stock or with suppliers before the order proceeds.", icon: "check" },
        { title: "Warehouse coordination", body: "The order is allocated and prepared for dispatch in coordination with the warehouse.", icon: "warehouse" },
        { title: "Supply & delivery coordination", body: "Supply is coordinated to the customer and the order is closed once received.", icon: "truck" },
      ],
    },
    technology: {
      title: "How the web application supports this workflow",
      body: "MedihubX uses a web-based application to organise these steps. Which functions are available to each customer is confirmed during onboarding.",
      points: [
        "Recording hospital and pharmacy orders",
        "Tracking procurement requests through each stage",
        "Checking product and stock information",
        "Coordinating orders with the warehouse",
        "Following delivery coordination",
      ],
      image: img.nurseComputer,
    },
    categories: ["medicines", "consumables", "hospital-supplies"],
    cta: {
      title: "Let’s discuss your institutional supply requirements",
      body: "Tell us about your organisation, the products you buy and how you order today. MedihubX will propose a way of working that fits.",
      label: "Discuss institutional supply",
      inquiryType: "hospital-procurement",
      image: "/images/doctors-computer-discussion.webp",
    },
  },
  {
    slug: "warehouse-inventory",
    name: "Warehouse & Inventory Management",
    icon: "warehouse",
    summary: "Stock management, inventory visibility, order allocation and replenishment coordination.",
    meta: {
      title: "Pharmaceutical Warehouse & Inventory Management",
      description:
        "How MedihubX organises pharmaceutical warehouse operations: product-wise stock records, order allocation, stock movement and replenishment coordination.",
    },
    header: {
      eyebrow: "Warehouse & Inventory Management",
      title: "Pharmaceutical warehouse and inventory management for healthcare products",
      lead: "Accurate stock records and well-run warehouse operations are the foundation of dependable pharmaceutical supply. MedihubX manages stock, allocates orders and coordinates replenishment with technology support.",
      image: "/images/distribution-centre-totes.webp",
      position: "center 45%",
    },
    cardImage: img.forkliftPallets,
    listImage: img.barcodeScanner,
    overview: {
      title: "Stock you can account for",
      body: "MedihubX treats inventory as a shared record between the warehouse, the operations team and the customer. Every product has a stock record, every order is allocated against it, and stock movements are coordinated so that replenishment happens before shortages do.",
      points: ["Product-wise stock records", "Orders allocated against recorded stock", "Replenishment coordinated with suppliers"],
      image: img.warehouseTeam,
    },
    services: {
      title: "Warehouse and inventory functions",
      layout: "cards",
      items: [
        {
          slug: "stock-management",
          title: "Warehouse stock management",
          icon: "warehouse",
          summary: "Receiving, storing and recording pharmaceutical and healthcare stock in an organised way.",
          application: "Keeps stock organised and accounted for from receipt to dispatch.",
          highlights: ["Goods receipt", "Organised storage", "Dispatch preparation"],
          inquiryType: "warehouse-inventory",
        },
        {
          slug: "inventory-monitoring",
          title: "Inventory monitoring",
          icon: "chart",
          summary: "Regular review of stock levels across products so that issues are identified early.",
          application: "Helps prevent shortages and excess stock.",
          highlights: ["Stock level reviews", "Low-stock identification", "Slow-moving stock review"],
          inquiryType: "warehouse-inventory",
        },
        {
          slug: "product-stock-records",
          title: "Product-wise stock records",
          icon: "clipboard",
          summary: "A stock record for each product, updated as goods are received, allocated and dispatched.",
          application: "Gives operations and customers a consistent view of what is held.",
          highlights: ["Per-product records", "Receipts and issues recorded", "Record reconciliation"],
          inquiryType: "warehouse-inventory",
        },
        {
          slug: "order-allocation",
          title: "Order allocation",
          icon: "box",
          summary: "Allocating customer orders against available stock before they are prepared for dispatch.",
          application: "Ensures orders are only confirmed against stock that is actually held.",
          highlights: ["Allocation against stock", "Partial and back-order handling", "Order preparation"],
          inquiryType: "warehouse-inventory",
        },
        {
          slug: "stock-movement",
          title: "Stock movement coordination",
          icon: "truck",
          summary: "Coordinating inbound and outbound movements between suppliers, the warehouse and customers.",
          application: "Keeps handovers organised and recorded.",
          highlights: ["Inbound coordination", "Outbound dispatch coordination", "Movement records"],
          inquiryType: "warehouse-inventory",
        },
        {
          slug: "warehouse-operations",
          title: "Warehouse operations",
          icon: "layers",
          summary: "Day-to-day warehouse processes for storing and handling healthcare products appropriately.",
          application: "Supports storage conditions and handling appropriate to each product category.",
          highlights: ["Defined handling processes", "Storage organisation", "Operational checks"],
          inquiryType: "warehouse-inventory",
        },
        {
          slug: "inventory-visibility",
          title: "Inventory visibility",
          icon: "search",
          summary: "Making stock information available to the people who need it — operations, sales and, where agreed, customers.",
          application: "Reduces back-and-forth when confirming availability.",
          highlights: ["Shared stock information", "Availability confirmation", "Customer updates where agreed"],
          inquiryType: "warehouse-inventory",
        },
        {
          slug: "replenishment-coordination",
          title: "Stock replenishment coordination",
          icon: "handshake",
          summary: "Coordinating reorders with suppliers based on stock levels and expected demand.",
          application: "Helps keep regularly ordered products available.",
          highlights: ["Reorder planning", "Supplier coordination", "Inbound scheduling"],
          inquiryType: "warehouse-inventory",
        },
      ],
    },
    technology: {
      title: "How technology supports warehouse and inventory operations",
      body: "MedihubX's web-based application is used to keep stock records, allocate orders and coordinate stock movements, so that the warehouse, operations team and customers work from the same information.",
      points: [
        "Product and stock records maintained in one system",
        "Orders allocated against recorded stock",
        "Stock movements recorded as they happen",
        "Stock information available to the operations team",
      ],
      image: img.scanningShelf,
    },
    capabilities: {
      title: "Optional and configurable capabilities",
      body: "The capabilities below are commonly used in pharmaceutical warehousing. They are shown as proposed or configurable and are not claimed as implemented in MedihubX's current system unless marked otherwise.",
      items: [
        { title: "Real-time inventory updates", body: "Stock records updated automatically at every transaction.", icon: "chart", status: "proposed" },
        { title: "Batch and expiry tracking", body: "Recording batch numbers and expiry dates for each product line.", icon: "clipboard", status: "proposed" },
        { title: "FEFO picking", body: "First-expiry, first-out allocation of stock to orders.", icon: "layers", status: "proposed" },
        { title: "Barcode scanning", body: "Scanning products at receipt, picking and dispatch.", icon: "search", status: "proposed" },
        { title: "Automated replenishment", body: "Reorder suggestions generated from stock levels and demand.", icon: "network", status: "proposed" },
      ],
    },
    categories: ["medicines", "consumables"],
    cta: {
      title: "Looking for organised warehouse and inventory support?",
      body: "Tell us about the products, volumes and storage requirements involved. MedihubX will explain how it can support your operation.",
      label: "Discuss warehouse & inventory",
      inquiryType: "warehouse-inventory",
      image: "/images/warehouse-totes-aisles.webp",
    },
  },
];

export function getSolutionArea(slug: string): SolutionArea | undefined {
  return solutionAreas.find((a) => a.slug === slug);
}

export const solutionHref = (slug: SolutionSlug) => `/solutions/${slug}`;

/** Inquiry link that pre-selects the inquiry category and names the service of interest. */
export function serviceInquiryHref(service: Pick<SolutionService, "inquiryType" | "title">) {
  return `/contact?type=${service.inquiryType}&interest=${encodeURIComponent(service.title)}`;
}

/* ------------------------------------------------------------------------ */
/*  Supply-chain ecosystem and flow                                          */
/* ------------------------------------------------------------------------ */

/** Participants MedihubX connects (home page ecosystem visual). */
export interface FlowPoint extends CopyPoint {
  icon: IconName;
}

export const ecosystem: Record<"supply" | "hub" | "demand", FlowPoint[]> = {
  supply: [
    { title: "Manufacturers & suppliers", body: "Pharmaceutical and medical product manufacturers and their suppliers.", icon: "factory" },
    { title: "Wholesale distributors", body: "Distributors holding and moving healthcare products.", icon: "truck" },
  ],
  hub: [{ title: "Warehouses", body: "Stock received, recorded, allocated and dispatched.", icon: "warehouse" }],
  demand: [
    { title: "Pharmacies", body: "Retail and hospital pharmacies.", icon: "store" },
    { title: "Hospitals", body: "Hospital pharmacies, stores and departments.", icon: "hospital" },
    { title: "Healthcare institutions", body: "Clinics, diagnostic centres and other institutions.", icon: "network" },
  ],
};

/** Five-stage overview (home page). */
export const supplyFlowOverview: (CopyPoint & { icon: IconName })[] = [
  { title: "Supplier", body: "Manufacturers and suppliers provide pharmaceutical and medical products.", icon: "factory" },
  { title: "Distribution / warehouse", body: "Stock is received, recorded and stored.", icon: "warehouse" },
  { title: "Order processing", body: "Orders are confirmed and allocated against available stock.", icon: "clipboard" },
  { title: "Pharmacy / hospital", body: "The customer's order is prepared for supply.", icon: "hospital" },
  { title: "Delivery coordination", body: "Supply to the customer is coordinated and confirmed.", icon: "truck" },
];

/** Six-stage flow with how the application supports each stage (technology page). */
export const platformFlow: (CopyPoint & { icon: IconName; support: string })[] = [
  { title: "Supplier / manufacturer", body: "Products enter the supply chain.", support: "Supplier and product details recorded", icon: "factory" },
  { title: "Pharmaceutical distribution", body: "Purchases and inbound supply are coordinated.", support: "Purchase and inbound coordination", icon: "pill" },
  { title: "Warehouse & inventory", body: "Stock is received, recorded and stored.", support: "Product-wise stock records", icon: "warehouse" },
  { title: "Order processing", body: "Customer orders are confirmed and allocated.", support: "Order entry, confirmation and allocation", icon: "clipboard" },
  { title: "Hospital / pharmacy", body: "Customers receive and acknowledge supply.", support: "Order status for the customer, where enabled", icon: "hospital" },
  { title: "Delivery coordination", body: "Dispatch and receipt are coordinated.", support: "Delivery coordination records", icon: "truck" },
];

/* ------------------------------------------------------------------------ */
/*  Technology platform                                                      */
/* ------------------------------------------------------------------------ */

/**
 * Modules of MedihubX's web-based supply-chain application.
 * "confirmed": MedihubX confirmed (22 Dec 2026) that the application supports this business area:
 *   hospital and pharmacy order management, warehouse management, medicine stock management, inventory
 *   coordination, product management, procurement coordination, and delivery management / supply coordination.
 *   Descriptions stay at the level of the business area; do not add specific features until each is verified.
 * "to-confirm": not yet confirmed. Change to "confirmed" or "proposed" once MedihubX verifies it.
 */
export const platformModules: Capability[] = [
  { title: "Hospital & pharmacy order management", body: "Recording customer orders from hospitals and pharmacies and following them from request to completion.", icon: "clipboard", status: "confirmed" },
  { title: "Product management", body: "Maintaining product information and categories in one place.", icon: "layers", status: "confirmed" },
  { title: "Medicine stock management", body: "Product-wise records of medicine stock as it is received, allocated and issued.", icon: "chart", status: "confirmed" },
  { title: "Inventory coordination", body: "Keeping stock positions aligned between the warehouse, the operations team and customer orders.", icon: "network", status: "confirmed" },
  { title: "Warehouse management", body: "Coordinating receipt, storage, allocation and dispatch activities.", icon: "warehouse", status: "confirmed" },
  { title: "Procurement coordination", body: "Capturing hospital and pharmacy requirements and coordinating procurement against them.", icon: "hospital", status: "confirmed" },
  { title: "Delivery management & supply coordination", body: "Coordinating and recording the dispatch and receipt of customer orders.", icon: "truck", status: "confirmed" },
  { title: "Supplier coordination", body: "Recording supplier details, purchase requirements and inbound supply.", icon: "factory", status: "to-confirm" },
  { title: "Business operations dashboard", body: "An overview of orders, stock and activity for the operations team.", icon: "network", status: "to-confirm" },
];

/** Five operational functions summarised on the home page. */
export const platformHighlights: (CopyPoint & { icon: IconName })[] = [
  { title: "Order management", body: "Hospital and pharmacy orders recorded and followed through.", icon: "clipboard" },
  { title: "Stock & inventory", body: "Product-wise stock records the team can rely on.", icon: "chart" },
  { title: "Warehouse coordination", body: "Orders allocated and prepared with the warehouse.", icon: "warehouse" },
  { title: "Procurement workflows", body: "Requests captured with clear stages and confirmations.", icon: "hospital" },
  { title: "Delivery coordination", body: "Dispatch and receipt of customer orders coordinated and recorded.", icon: "truck" },
];
