import "server-only";
import { cache } from "react";
import { serverEnv } from "@/config/env";
import { demoArticles } from "@/data/demo/articles";
import { demoPartners } from "@/data/demo/partners";
import { demoProducts } from "@/data/demo/products";
import type { Article, ContentSourceKind, Partner, Product, SourcedResult } from "@/lib/types";
import { fetchCollection } from "./api-client";
import { normalizeArticle, normalizePartner, normalizeProduct } from "./normalize";

/**
 * Content access layer. Pages call these functions only — never the demo
 * data or the API client directly — so switching CONTENT_SOURCE requires no
 * page changes.
 */

const source: ContentSourceKind = serverEnv.contentSource;
const isPublished = (item: { published?: boolean; status?: string }) =>
  item.published !== false && (item.status === undefined || item.status === "active");
const defined = <T,>(v: T | undefined): v is T => v !== undefined;

export const getProducts = cache(async (): Promise<SourcedResult<Product[]>> => {
  const raw = source === "api" ? (await fetchCollection("products")).map(normalizeProduct).filter(defined) : demoProducts;
  return { data: raw.filter(isPublished), source };
});

export const getProductBySlug = cache(async (slug: string): Promise<SourcedResult<Product | undefined>> => {
  const { data } = await getProducts();
  return { data: data.find((p) => p.slug === slug), source };
});

function byDateDesc(a: Article, b: Article) {
  if (a.publishedAt && b.publishedAt) return b.publishedAt.localeCompare(a.publishedAt);
  if (a.publishedAt) return -1;
  if (b.publishedAt) return 1;
  return 0;
}

export const getArticles = cache(async (): Promise<SourcedResult<Article[]>> => {
  const raw = source === "api" ? (await fetchCollection("articles")).map(normalizeArticle).filter(defined) : demoArticles;
  return { data: raw.filter(isPublished).sort(byDateDesc), source };
});

export const getArticleBySlug = cache(async (slug: string): Promise<SourcedResult<Article | undefined>> => {
  const { data } = await getArticles();
  return { data: data.find((a) => a.slug === slug), source };
});

/** Only verified partners are ever returned. */
export const getPartners = cache(async (): Promise<SourcedResult<Partner[]>> => {
  const raw = source === "api" ? (await fetchCollection("partners")).map(normalizePartner).filter(defined) : demoPartners;
  return { data: raw.filter((p) => p.verified), source };
});

export const contentSource = source;
