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

/**
 * Catalog listing lifecycle. This is NOT stock or availability — it only
 * controls whether an entry is listed. Only "active" entries are shown.
 */
export type ProductStatus = "active" | "draft" | "archived";

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Category slug; must match a configured ProductCategory. */
  category: string;
  description: string;
  manufacturer?: string;
  productCode?: string;
  images: MediaImage[];
  /** Listing status (not stock). Defaults to "active". */
  status?: ProductStatus;
  /** Entries with `published: false` are never shown. Defaults to true. */
  published?: boolean;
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
