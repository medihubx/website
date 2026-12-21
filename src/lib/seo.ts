import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetaInput {
  /** Page title. The site name is appended by the root layout's title template. */
  title: string;
  /** Unique summary of the page for search results (aim for 120–160 characters). */
  description: string;
  /** Route path beginning with "/". Used for the canonical URL. */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Keep the page out of search results (sample/demo content, drafts). Links are still followed. */
  noIndex?: boolean;
  /** Social sharing image (path under /public or absolute URL). Defaults to the generated brand card. */
  image?: { src: string; alt: string; width?: number; height?: number };
}

/** The generated brand card (src/app/opengraph-image.tsx). */
export const defaultShareImage = {
  src: "/opengraph-image",
  alt: `${siteConfig.name} — ${siteConfig.tagline}`,
  width: 1200,
  height: 630,
};

/** Consistent per-page metadata: title, description, canonical, Open Graph and Twitter/X. */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex,
  image = defaultShareImage,
}: PageMetaInput): Metadata {
  const shareTitle = path === "/" ? title : `${title} | ${siteConfig.name}`;
  const images = [{ url: image.src, alt: image.alt, ...(image.width ? { width: image.width, height: image.height } : {}) }];
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "en_IN",
      type,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      images,
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(iso));
}
