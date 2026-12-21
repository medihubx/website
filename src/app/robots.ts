import type { MetadataRoute } from "next";
import { serverEnv } from "@/config/env";
import { siteUrl } from "@/config/public-env";

/** Generated at build time (required for the static export). */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (!serverEnv.allowIndexing) {
    // Pre-launch: block all crawlers until content and legal pages are approved.
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
