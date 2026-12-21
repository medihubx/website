import type { Partner } from "@/lib/types";

/**
 * DEMO PARTNERS — intentionally empty.
 *
 * The site never displays invented or unverified partner organisations.
 * Partners appear only when supplied by a real content source with
 * `verified: true`. Example shape:
 *
 *   {
 *     id: "partner-001",
 *     name: "Organisation name",
 *     description: "One-line description approved by the partner.",
 *     logo: { src: "https://cdn.example/logo.svg", alt: "Organisation name logo" },
 *     website: "https://example.org",
 *     verified: true,
 *   }
 */
export const demoPartners: Partner[] = [];
