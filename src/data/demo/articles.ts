import type { Article } from "@/lib/types";

/**
 * ===========================================================================
 *  DEMO ARTICLES — PLACEHOLDER EDITORIAL CONTENT
 * ===========================================================================
 *  These are layout placeholders, not MedihubX announcements or news. They carry no
 *  publication date on purpose. They are labelled "Placeholder article" in
 *  the UI while CONTENT_SOURCE=demo.
 */
const placeholderBody = (topic: string) => `This is placeholder text used to demonstrate the article layout in MedihubX Insights. It is not a published statement, announcement or news item from MedihubX.

A real version of this article could discuss ${topic}, written or approved by MedihubX, with sources cited where facts or figures are used.

Replace this article by connecting a content source (see the README) or remove it before launch. Do not add authors, credentials or publication dates until they are real.`;

export const demoArticles: Article[] = [
  {
    id: "demo-article-001",
    slug: "placeholder-pharmaceutical-distribution",
    title: "Placeholder: how pharmaceutical distribution connects suppliers and buyers",
    excerpt: "A placeholder article demonstrating the Insights layout for a pharmaceutical distribution topic. Not a MedihubX publication.",
    body: placeholderBody("the stages between a pharmaceutical supplier and a pharmacy or hospital"),
    category: "pharmaceutical-distribution",
    image: { src: "/images/pharmacy-storeroom.webp", alt: "Pharmaceutical storeroom with metal shelving stocked with medicine cartons" },
  },
  {
    id: "demo-article-002",
    slug: "placeholder-pharmacy-ordering",
    title: "Placeholder: organising pharmacy replenishment",
    excerpt: "Placeholder copy showing how a pharmacy supply-chain article will appear. Not a MedihubX announcement.",
    body: placeholderBody("how pharmacies can organise regular ordering with fewer suppliers"),
    category: "pharmacy-supply-chain",
    image: { src: "/images/pharmacy-dispensary.webp", alt: "Pharmacist taking a medicine carton from a pharmacy shelf" },
  },
  {
    id: "demo-article-003",
    slug: "placeholder-hospital-procurement",
    title: "Placeholder: planning institutional healthcare procurement",
    excerpt: "A placeholder article for a healthcare procurement topic. No claims or recommendations are made.",
    body: placeholderBody("how hospitals and institutions can structure procurement requirements"),
    category: "healthcare-procurement",
    image: { src: "/images/hospital-clinicians-tablet.webp", alt: "Two clinicians reviewing information on a tablet" },
  },
  {
    id: "demo-article-004",
    slug: "placeholder-warehouse-organisation",
    title: "Placeholder: organising a healthcare products warehouse",
    excerpt: "A placeholder warehouse management article demonstrating the layout. Not a MedihubX publication.",
    body: placeholderBody("the processes involved in receiving, storing and dispatching healthcare products"),
    category: "warehouse-management",
    image: { src: "/images/distribution-centre-totes.webp", alt: "Distribution centre with racking and rows of picking totes and cartons" },
  },
  {
    id: "demo-article-005",
    slug: "placeholder-stock-records",
    title: "Placeholder: why product-wise stock records matter",
    excerpt: "Placeholder copy for an inventory management article. Replace with approved editorial content.",
    body: placeholderBody("keeping accurate stock records and allocating orders against them"),
    category: "inventory-management",
    image: { src: "/images/warehouse-cartons-racking.webp", alt: "Warehouse aisle with high racking holding palletised cartons" },
  },
  {
    id: "demo-article-006",
    slug: "placeholder-medical-supply-distribution",
    title: "Placeholder: consolidating medical consumable supply",
    excerpt: "Placeholder for a medical supply distribution article. Not a MedihubX announcement.",
    body: placeholderBody("how hospitals can consolidate recurring consumable and surgical supply lines"),
    category: "medical-supply-distribution",
    image: { src: "/images/surgical-instrument-tray.webp", alt: "Surgical scissors laid out on a stainless-steel instrument tray" },
  },
  {
    id: "demo-article-007",
    slug: "placeholder-healthcare-supply-technology",
    title: "Placeholder: the role of technology in healthcare distribution",
    excerpt: "Placeholder for a healthcare technology article. No product or feature claims are made.",
    body: placeholderBody("how order, stock and warehouse information can be organised in one system"),
    category: "healthcare-technology",
    image: { src: "/images/order-processing-tablet.webp", alt: "Two people checking stock information on a tablet beside storage shelves" },
  },
];
