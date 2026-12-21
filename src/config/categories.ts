import type { ArticleCategory, ProductCategory } from "@/lib/types";

/**
 * Product categories shown in the catalog filters.
 *
 * Remove or disable categories MedihubX does not supply, and confirm with MedihubX's
 * compliance/regulatory adviser which healthcare categories may be marketed in each
 * operating region (e.g. prescription medicines are restricted in many
 * jurisdictions and require the appropriate drug licences). `requiresRegionalReview`
 * is a reminder flag only.
 */
export interface ConfiguredProductCategory extends ProductCategory {
  enabled: boolean;
  requiresRegionalReview: boolean;
}

export const productCategories: ConfiguredProductCategory[] = [
  {
    id: "cat-medicines",
    slug: "medicines",
    name: "Pharmaceutical medicines",
    description: "Pharmaceutical products sourced from manufacturers and authorised distributors for trade and institutional buyers.",
    enabled: true,
    requiresRegionalReview: true,
  },
  {
    id: "cat-surgical",
    slug: "surgical-supplies",
    name: "Surgical products",
    description: "Surgical instruments, procedure materials and theatre supplies.",
    enabled: true,
    requiresRegionalReview: true,
  },
  {
    id: "cat-consumables",
    slug: "consumables",
    name: "Medical consumables",
    description: "Single-use and replenishable medical consumables.",
    enabled: true,
    requiresRegionalReview: true,
  },
  {
    id: "cat-hospital-supplies",
    slug: "hospital-supplies",
    name: "Hospital supplies",
    description: "Ward, housekeeping and general supplies used across hospital departments.",
    enabled: true,
    requiresRegionalReview: false,
  },
  {
    id: "cat-equipment",
    slug: "medical-equipment",
    name: "Healthcare equipment",
    description: "Clinical, diagnostic and facility equipment, where offered.",
    enabled: true,
    requiresRegionalReview: true,
  },
];

export const enabledProductCategories = productCategories.filter((c) => c.enabled);

export function getProductCategory(slug: string): ConfiguredProductCategory | undefined {
  return productCategories.find((c) => c.slug === slug);
}

/** Insights categories. */
export const articleCategories: ArticleCategory[] = [
  { slug: "pharmaceutical-distribution", name: "Pharmaceutical distribution" },
  { slug: "pharmacy-supply-chain", name: "Pharmacy supply chain" },
  { slug: "healthcare-procurement", name: "Healthcare procurement" },
  { slug: "warehouse-management", name: "Warehouse management" },
  { slug: "inventory-management", name: "Inventory management" },
  { slug: "medical-supply-distribution", name: "Medical supply distribution" },
  { slug: "healthcare-technology", name: "Healthcare technology" },
];

export function getArticleCategory(slug: string): ArticleCategory | undefined {
  return articleCategories.find((c) => c.slug === slug);
}
