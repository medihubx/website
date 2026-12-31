import "server-only";
import { catalogCategories } from "@/config/catalog";
import data from "@/data/catalog/products.json";
import type { CatalogProduct } from "@/lib/types";

/** The full product list. It holds no prices, trade rates or stock levels. */
export const catalogProducts = data as CatalogProduct[];

export function productsInCategory(slug: string): CatalogProduct[] {
  return catalogProducts.filter((p) => p.category === slug);
}

/** Categories that currently have products, with their product counts. */
export const categoriesWithCounts = catalogCategories
  .map((c) => ({ ...c, count: productsInCategory(c.slug).length }))
  .filter((c) => c.count > 0);

const unknown = catalogProducts.find((p) => !catalogCategories.some((c) => c.slug === p.category));
if (unknown) throw new Error(`Catalog product "${unknown.id}" has an unknown category "${unknown.category}".`);
