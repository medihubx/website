import type { BannerImage } from "@/components/PageHeader";
import type { Faq } from "@/content/faqs";
import { locationData } from "@/content/location-data";

/**
 * MedihubX focus markets in Maharashtra (service-area pages).
 *
 * Approved by MedihubX on 22 Dec 2026 as its target markets. Wording rules for these pages:
 * - Call them "focus markets" / "areas we work with". Supply to any location is confirmed per inquiry.
 * - MedihubX's only premises is the Pimpri-Chinchwad office. Never mention local offices, warehouses,
 *   branches, delivery times or fleet in other cities.
 * - Local facts (district, division, FDA office, public institutions) must have a source URL.
 * - Each page must be genuinely different: unique intro, local context, facts and FAQs.
 * - Pune + Pimpri-Chinchwad and Dhule + Nandurbar share a page (see SEO/MAHARASHTRA-SEO.md).
 */

export type RegionKey = "western" | "north";

export const regions: Record<RegionKey, { name: string; summary: string }> = {
  western: {
    name: "Western Maharashtra",
    summary: "Pune and Pimpri-Chinchwad, with Satara, Sangli and Kolhapur to the south. All in the Pune revenue division.",
  },
  north: {
    name: "North Maharashtra",
    summary: "Nashik and Ahilyanagar, and the Khandesh districts of Dhule, Nandurbar and Jalgaon. All in the Nashik revenue division.",
  },
};

export interface SourcedFact {
  label: string;
  value: string;
  source?: { label: string; href: string };
}

export interface ServiceLocation {
  slug: string;
  /** Name used in headings and links. */
  name: string;
  /** Other names people search with (e.g. the former name of a renamed city). */
  alsoKnownAs?: string[];
  region: RegionKey;
  /** Revenue division (Government of Maharashtra district list). */
  division: "Pune" | "Nashik";
  /** Individual cities covered by the page (used in structured data). */
  cities: string[];
  /** Map points with approximate city-centre coordinates (schematic map only). */
  points: { label: string; lat: number; lng: number; labelSide?: "left" | "right" }[];
  /** Search title (≤ ~50 characters; the site name is appended) and description (120–160 characters). */
  seo: { title: string; description: string };
  /** Primary and secondary keywords (documentation; see SEO/MAHARASHTRA-SEO.md). */
  keywords: { primary: string; secondary: string[] };
  /** Page H1. */
  title: string;
  /** Opening paragraph. */
  lead: string;
  /** Local context paragraphs: who buys, how supply is coordinated from Pune. */
  context: string[];
  /** Short line shown on cards and the hub page. */
  summary: string;
  /** Local photo: page banner and hub card. Must be a real photo of the place, with its credit. */
  image: BannerImage & { alt: string; credit: NonNullable<BannerImage["credit"]> };
  /** Verified local facts with sources. */
  facts: SourcedFact[];
  /** How the four MedihubX solution areas apply to buyers here (one line each, unique per city). */
  focus: { pharma: string; medical: string; hospitals: string; warehouse: string };
  faqs: Faq[];
}

export interface MapPoint {
  slug: string;
  label: string;
  lat: number;
  lng: number;
  labelSide?: "left" | "right";
  isOffice?: boolean;
}

export const OFFICE_LOCATION = "pune-pimpri-chinchwad";

/** Banner photo for the /service-areas hub. */
export const serviceAreasHubImage: BannerImage = {
  src: "/images/areas/maharashtra-sahyadri-mountains.webp",
  position: "center 55%",
  credit: {
    caption: "Sahyadri (Western Ghats), Maharashtra",
    author: "Dnyanesh Baravkar",
    href: "https://unsplash.com/photos/4-IlbZOpJYQ",
    license: "Unsplash License",
    licenseHref: "https://unsplash.com/license",
  },
};

export const serviceLocations: ServiceLocation[] = locationData;

export const locationHref = (slug: string) => `/service-areas/${slug}`;

export const getLocation = (slug: string) => serviceLocations.find((l) => l.slug === slug);

export const mapPoints: MapPoint[] = serviceLocations.flatMap((l) =>
  l.points.map((p) => ({ slug: l.slug, ...p, isOffice: l.slug === OFFICE_LOCATION })),
);
