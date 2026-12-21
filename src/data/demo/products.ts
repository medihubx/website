import type { Product } from "@/lib/types";

/**
 * ===========================================================================
 *  DEMO PRODUCT DATA — NOT REAL PRODUCTS
 * ===========================================================================
 *  These entries exist only to demonstrate the catalog layout. They are used
 *  when CONTENT_SOURCE=demo and are always labelled "Sample entry" in the UI.
 *
 *  - No real brands, manufacturers, prices, stock levels or approvals.
 *  - Replace by connecting a real source (CONTENT_SOURCE=api) — do not edit
 *    these into "real" products.
 *  - Some entries deliberately omit optional fields to show that the detail
 *    page only renders fields that exist.
 */
export const demoProducts: Product[] = [
  {
    id: "demo-001",
    slug: "sample-examination-gloves",
    name: "Sample examination gloves",
    category: "consumables",
    description:
      "Placeholder catalog entry illustrating how a consumables listing appears. Replace with the manufacturer-approved description, specifications and pack information.",
    manufacturer: "Example manufacturer (placeholder)",
    productCode: "DEMO-CON-001",
    images: [],
  },
  {
    id: "demo-002",
    slug: "sample-wound-dressing-pack",
    name: "Sample wound dressing pack",
    category: "consumables",
    description:
      "Placeholder entry for a dressing product. Real listings should use the description supplied by the manufacturer or distributor.",
    manufacturer: "Example manufacturer (placeholder)",
    productCode: "DEMO-CON-002",
    images: [],
  },
  {
    id: "demo-003",
    slug: "sample-syringe-assortment",
    name: "Sample syringe assortment",
    category: "consumables",
    description: "Placeholder entry. This sample intentionally has no manufacturer listed to show how missing fields are handled.",
    productCode: "DEMO-CON-003",
    images: [],
  },
  {
    id: "demo-004",
    slug: "sample-surgical-instrument-set",
    name: "Sample surgical instrument set",
    category: "surgical-supplies",
    description:
      "Placeholder entry illustrating a surgical supplies listing. Replace with the verified product description, set contents and manufacturer details.",
    manufacturer: "Example manufacturer (placeholder)",
    productCode: "DEMO-SUR-001",
    images: [],
  },
  {
    id: "demo-005",
    slug: "sample-suture-material",
    name: "Sample suture material",
    category: "surgical-supplies",
    description: "Placeholder entry for surgical materials. Specifications must come from the manufacturer's documentation.",
    manufacturer: "Example manufacturer (placeholder)",
    productCode: "DEMO-SUR-002",
    images: [],
  },
  {
    id: "demo-006",
    slug: "sample-surgical-drape",
    name: "Sample surgical drape",
    category: "surgical-supplies",
    description: "Placeholder entry. This sample has no product code to show how optional fields are omitted.",
    manufacturer: "Example manufacturer (placeholder)",
    images: [],
  },
  {
    id: "demo-007",
    slug: "sample-patient-monitor",
    name: "Sample patient monitor",
    category: "medical-equipment",
    description:
      "Placeholder entry illustrating a medical equipment listing. Replace with the manufacturer's product description and documentation references.",
    manufacturer: "Example manufacturer (placeholder)",
    productCode: "DEMO-EQP-001",
    images: [],
  },
  {
    id: "demo-008",
    slug: "sample-examination-couch",
    name: "Sample examination couch",
    category: "medical-equipment",
    description: "Placeholder entry for clinic furniture and fixed equipment.",
    manufacturer: "Example manufacturer (placeholder)",
    productCode: "DEMO-EQP-002",
    images: [],
  },
  {
    id: "demo-009",
    slug: "sample-oral-solid-medicine",
    name: "Sample oral solid medicine",
    category: "medicines",
    description:
      "Placeholder entry illustrating a medicines listing. Real entries must use approved product information for the relevant region and must not include therapeutic claims on this website.",
    manufacturer: "Example manufacturer (placeholder)",
    productCode: "DEMO-MED-001",
    images: [],
  },
  {
    id: "demo-010",
    slug: "sample-injectable-medicine",
    name: "Sample injectable medicine",
    category: "medicines",
    description:
      "Placeholder entry. Whether and how medicines may be listed publicly depends on the regulations in each region where MedihubX operates.",
    manufacturer: "Example manufacturer (placeholder)",
    productCode: "DEMO-MED-002",
    images: [],
  },
  {
    id: "demo-101",
    slug: "sample-hospital-bed-linen-set",
    name: "Sample hospital linen set",
    category: "hospital-supplies",
    description:
      "Placeholder entry illustrating a hospital supplies listing. Replace with the supplier-approved product name, specification and pack details.",
    manufacturer: "Example manufacturer (placeholder)",
    productCode: "DEMO-HSP-001",
    images: [],
  },
  {
    id: "demo-102",
    slug: "sample-patient-identification-bands",
    name: "Sample patient identification bands",
    category: "hospital-supplies",
    description:
      "Placeholder entry for a ward supplies item. This sample intentionally has no manufacturer listed to show how missing fields are handled.",
    productCode: "DEMO-HSP-002",
    images: [],
  },
  {
    id: "demo-103",
    slug: "sample-oral-solid-dosage-pack",
    name: "Sample oral solid dosage pack",
    category: "medicines",
    description:
      "Placeholder entry for a pharmaceutical listing. Real listings must use the approved product name, strength and pack information supplied by the manufacturer — no clinical claims.",
    manufacturer: "Example manufacturer (placeholder)",
    productCode: "DEMO-MED-003",
    images: [],
  },
  {
    id: "demo-105",
    slug: "sample-draft-entry",
    name: "Sample draft entry (never shown)",
    category: "consumables",
    description: "Listing with status \"draft\" — excluded from the catalog, sitemap and detail routes.",
    images: [],
    status: "draft",
  },
  {
    id: "demo-011",
    slug: "sample-unpublished-entry",
    name: "Sample unpublished entry",
    category: "consumables",
    description: "This entry is marked unpublished and should never appear on the site.",
    images: [],
    published: false,
  },
];
