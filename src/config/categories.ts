import type { ArticleCategory, ProductCategory } from "@/lib/types";

/**
 * Product categories shown in the catalog filters and on the home page.
 *
 * Remove or disable categories MedihubX does not supply, and confirm with MedihubX's
 * compliance/regulatory adviser which categories may be marketed in each
 * operating region (e.g. prescription medicines are restricted in many
 * jurisdictions). `requiresRegionalReview` is a reminder flag only.
 */
export interface ConfiguredProductCategory extends ProductCategory {
  enabled: boolean;
  requiresRegionalReview: boolean;
}

export const productCategories: ConfiguredProductCategory[] = [
  {
    id: "cat-medicines",
    slug: "medicines",
    name: "Medicines",
    description: "Pharmaceutical products sourced from manufacturers and distributors.",
    enabled: true,
    requiresRegionalReview: true,
  },
  {
    id: "cat-surgical",
    slug: "surgical-supplies",
    name: "Surgical supplies",
    description: "Surgical instruments, materials and procedure-related supplies.",
    enabled: true,
    requiresRegionalReview: true,
  },
  {
    id: "cat-equipment",
    slug: "medical-equipment",
    name: "Medical equipment",
    description: "Clinical and diagnostic equipment for healthcare facilities.",
    enabled: true,
    requiresRegionalReview: true,
  },
  {
    id: "cat-consumables",
    slug: "consumables",
    name: "Consumables",
    description: "Everyday single-use and replenishable healthcare supplies.",
    enabled: true,
    requiresRegionalReview: true,
  },
];

export const enabledProductCategories = productCategories.filter((c) => c.enabled);

export function getProductCategory(slug: string): ConfiguredProductCategory | undefined {
  return productCategories.find((c) => c.slug === slug);
}

/** Media hub categories. */
export const articleCategories: ArticleCategory[] = [
  { slug: "company", name: "Company updates" },
  { slug: "supply-chain", name: "Supply chain" },
  { slug: "guides", name: "Buyer guides" },
];

export function getArticleCategory(slug: string): ArticleCategory | undefined {
  return articleCategories.find((c) => c.slug === slug);
}
