import type { Article, MediaImage, Partner, Product, ProductStatus } from "@/lib/types";

/**
 * Defensive normalisers: convert unknown API records into typed models and
 * drop records missing required fields, instead of rendering broken pages.
 */

type Rec = Record<string, unknown>;

const isRec = (v: unknown): v is Rec => typeof v === "object" && v !== null;
const str = (v: unknown): string | undefined => (typeof v === "string" && v.trim() !== "" ? v.trim() : undefined);
const optBool = (v: unknown): boolean | undefined => (typeof v === "boolean" ? v : undefined);

function image(v: unknown): MediaImage | undefined {
  if (!isRec(v)) return undefined;
  const src = str(v.src) ?? str(v.url);
  if (!src) return undefined;
  return {
    src,
    alt: str(v.alt) ?? "",
    width: typeof v.width === "number" ? v.width : undefined,
    height: typeof v.height === "number" ? v.height : undefined,
  };
}

function required(r: Rec, keys: string[]): Record<string, string> | undefined {
  const out: Record<string, string> = {};
  for (const k of keys) {
    const value = str(r[k]);
    if (!value) return undefined;
    out[k] = value;
  }
  return out;
}

export function normalizeProduct(v: unknown): Product | undefined {
  if (!isRec(v)) return undefined;
  const req = required(v, ["id", "slug", "name", "category", "description"]);
  if (!req) return undefined;
  return {
    id: req.id!,
    slug: req.slug!,
    name: req.name!,
    category: req.category!,
    description: req.description!,
    manufacturer: str(v.manufacturer),
    productCode: str(v.productCode),
    images: Array.isArray(v.images) ? v.images.map(image).filter((i): i is MediaImage => Boolean(i)) : [],
    status: productStatus(v.status),
    published: optBool(v.published),
  };
}

export function normalizeArticle(v: unknown): Article | undefined {
  if (!isRec(v)) return undefined;
  const req = required(v, ["id", "slug", "title", "excerpt", "body", "category"]);
  if (!req) return undefined;
  const publishedAt = str(v.publishedAt);
  return {
    id: req.id!,
    slug: req.slug!,
    title: req.title!,
    excerpt: req.excerpt!,
    body: req.body!,
    category: req.category!,
    author: str(v.author),
    publishedAt: publishedAt && !Number.isNaN(Date.parse(publishedAt)) ? publishedAt : undefined,
    image: image(v.image),
    published: optBool(v.published),
  };
}

export function normalizePartner(v: unknown): Partner | undefined {
  if (!isRec(v)) return undefined;
  const req = required(v, ["id", "name", "description"]);
  if (!req) return undefined;
  const website = str(v.website);
  return {
    id: req.id!,
    name: req.name!,
    description: req.description!,
    logo: image(v.logo),
    website: website && /^https?:\/\//.test(website) ? website : undefined,
    verified: v.verified === true,
  };
}

function productStatus(v: unknown): ProductStatus | undefined {
  return v === "active" || v === "draft" || v === "archived" ? v : undefined;
}
