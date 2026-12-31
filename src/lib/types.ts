/**
 * Shared content models. These are the shapes every content source
 * (bundled demo data, CMS, or REST API) must be normalised into.
 */

export interface MediaImage {
  /** Absolute URL or path under /public. */
  src: string;
  /** Describe what the image shows. Required for accessibility. */
  alt: string;
  width?: number;
  height?: number;
  /**
   * True for a stock photo that illustrates the product type rather than
   * showing the actual product. A "Representative image" label is shown.
   */
  representative?: boolean;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
}

/** One entry in src/data/catalog/products.json. Never add prices, trade rates or stock here. */
export interface CatalogProduct {
  /** Unique; also the photo's file name in public/images/catalog. */
  id: string;
  /** Brand name as printed by the supplier. */
  name: string;
  composition: string;
  /** Pack size as printed by the supplier. Empty when the supplier does not state it. */
  pack: string;
  /** Dosage form, e.g. "Tablets". */
  form: string;
  /** Slug of a category in src/config/catalog.ts. */
  category: string;
  /** Company whose list the product comes from. */
  company: string;
  /** True when public/images/catalog/{id}.webp exists. */
  image?: true;
}

export interface ArticleCategory {
  slug: string;
  name: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  /** Plain text. Separate paragraphs with a blank line. */
  body: string;
  /** Category slug; must match a configured ArticleCategory. */
  category: string;
  author?: string;
  /** ISO 8601 date. Omit when no real publication date exists. */
  publishedAt?: string;
  image?: MediaImage;
  published?: boolean;
}

export interface Partner {
  id: string;
  name: string;
  description: string;
  logo?: MediaImage;
  website?: string;
  /** Only list a partner once the relationship has been verified and approved for publication. */
  verified: boolean;
}

/** Where content came from. Demo content is always labelled as such in the UI. */
export type ContentSourceKind = "demo" | "api";

export interface SourcedResult<T> {
  data: T;
  source: ContentSourceKind;
}
