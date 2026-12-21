import type { MetadataRoute } from "next";
import { serverEnv } from "@/config/env";
import { siteUrl } from "@/config/public-env";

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
