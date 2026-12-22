import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/public-env";
import { privacyPolicy, termsOfUse } from "@/content/legal";
import { locationHref, serviceLocations } from "@/content/locations";
import { solutionAreas } from "@/content/solutions";
import { getArticles, getProducts } from "@/lib/content";

/** Generated at build time (works for both Node hosting and the static export). */
export const dynamic = "force-static";

/** The static export (Hostinger) serves pages as folders, so URLs end in "/" there. */
const slash = process.env.STATIC_EXPORT === "true" ? "/" : "";
const url = (path: string) => (path === "/" ? `${siteUrl}/` : `${siteUrl}${path}${slash}`);

/** Only canonical, indexable pages belong here. Pages marked noindex are left out. */
const staticRoutes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/solutions/pharmaceutical-distribution", priority: 0.9 },
  { path: "/solutions/medical-supplies", priority: 0.9 },
  { path: "/solutions/hospitals-pharmacies", priority: 0.9 },
  { path: "/solutions/warehouse-inventory", priority: 0.9 },
  { path: "/solutions", priority: 0.8 },
  { path: "/technology", priority: 0.8 },
  { path: "/partners", priority: 0.8 },
  { path: "/service-areas", priority: 0.8 },
  ...serviceLocations.map((l) => ({ path: locationHref(l.slug), priority: 0.7 })),
  { path: "/about", priority: 0.7 },
  { path: "/leadership", priority: 0.7 },
  { path: "/contact", priority: 0.7 },
  { path: "/products", priority: 0.6 },
  { path: "/insights", priority: 0.5 },
  ...(privacyPolicy.approved ? [{ path: "/privacy-policy", priority: 0.2 }] : []),
  ...(termsOfUse.approved ? [{ path: "/terms-and-conditions", priority: 0.2 }] : []),
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Guard: every solution page must be listed above.
  for (const a of solutionAreas) {
    if (!staticRoutes.some((r) => r.path === `/solutions/${a.slug}`)) staticRoutes.push({ path: `/solutions/${a.slug}`, priority: 0.9 });
  }
  const entries: MetadataRoute.Sitemap = staticRoutes.map(({ path, priority }) => ({ url: url(path), changeFrequency: "monthly", priority }));

  // Products and articles are listed only when they come from a real content source:
  // sample/demo entries are noindex and must not be submitted to search engines.
  try {
    const [products, articles] = await Promise.all([getProducts(), getArticles()]);
    if (products.source !== "demo") {
      for (const p of products.data) entries.push({ url: url(`/products/${p.slug}`), changeFrequency: "weekly", priority: 0.5 });
    }
    if (articles.source !== "demo") {
      for (const a of articles.data)
        entries.push({
          url: url(`/insights/${a.slug}`),
          changeFrequency: "monthly",
          priority: 0.5,
          ...(a.publishedAt ? { lastModified: a.publishedAt } : {}),
        });
    }
  } catch (error) {
    console.error("Sitemap: content source unavailable", error);
  }
  return entries;
}
