import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetaInput {
  title: string;
  description: string;
  /** Route path beginning with "/". Used for the canonical URL. */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
  /** Social sharing image (path under /public or absolute URL). Defaults to the generated brand card. */
  image?: { src: string; alt: string };
}

/** Consistent per-page metadata: title, description, canonical, Open Graph and Twitter. */
export function pageMetadata({ title, description, path, type = "website", publishedTime, noIndex, image }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: path,
      siteName: siteConfig.name,
      type,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(image ? { images: [{ url: image.src, alt: image.alt }] } : {}),
    },
    twitter: { card: "summary_large_image", title: `${title} | ${siteConfig.name}`, description },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(iso));
}
