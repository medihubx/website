import type { MetadataRoute } from "next";
import { serverEnv } from "@/config/env";
import { siteUrl } from "@/config/public-env";

/** Generated at build time (required for the static export). */
export const dynamic = "force-static";

/** Server endpoints and helper files that are not pages. robots.txt is not access control: these are protected separately. */
const disallow = ["/api/", "/inquiry.php"];

/**
 * Crawler policy (documented in SEO/GEO-AEO-STRATEGY.md).
 * All legitimate search and AI-assistant crawlers are allowed on public pages, so MedihubX can be found and
 * described accurately in Google, Bing and AI answer engines. The named groups make the policy explicit;
 * to opt out of AI model training only, change the "training" group to `disallow: "/"`.
 */
const searchCrawlers = ["Googlebot", "Bingbot", "DuckDuckBot", "Applebot"];
const aiSearchCrawlers = ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "Claude-SearchBot", "Claude-User"];
const trainingCrawlers = ["Google-Extended", "GPTBot", "ClaudeBot", "Applebot-Extended", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  if (!serverEnv.allowIndexing) {
    // Pre-launch: block all crawlers until content and legal pages are approved.
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      { userAgent: searchCrawlers, allow: "/", disallow },
      { userAgent: aiSearchCrawlers, allow: "/", disallow },
      { userAgent: trainingCrawlers, allow: "/", disallow },
      { userAgent: "*", allow: "/", disallow },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
