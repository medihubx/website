import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/public-env";

/** The static export (Hostinger) serves pages as folders, so URLs end in "/" there. */
const slash = process.env.STATIC_EXPORT === "true" ? "/" : "";
import { solutionAreas } from "@/content/solutions";
import { getArticles, getProducts } from "@/lib/content";

/** Generated at build time (works for both Node hosting and the static export). */
export const dynamic = "force-static";

const staticRoutes = [
  "/",
  "/about",
  "/solutions",
  ...solutionAreas.map((a) => `/solutions/${a.slug}`),
  "/technology",
  "/products",
  "/partners",
  "/insights",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: path === "/" ? `${siteUrl}/` : `${siteUrl}${path}${slash}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));

  // If the content source is unavailable, still serve the static sitemap.
  try {
    const [{ data: products }, { data: articles }] = await Promise.all([getProducts(), getArticles()]);
    for (const p of products) entries.push({ url: `${siteUrl}/products/${p.slug}${slash}`, changeFrequency: "weekly", priority: 0.5 });
    for (const a of articles)
      entries.push({
        url: `${siteUrl}/insights/${a.slug}${slash}`,
        changeFrequency: "monthly",
        priority: 0.5,
        ...(a.publishedAt ? { lastModified: a.publishedAt } : {}),
      });
  } catch (error) {
    console.error("Sitemap: content source unavailable", error);
  }
  return entries;
}
