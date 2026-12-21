/** Browser-safe configuration (NEXT_PUBLIC_* variables are inlined at build time). */

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

/** On-page "Editable content" / "Needs confirmation" notes. Turn off after content review. */
export const showEditorialNotes = (process.env.NEXT_PUBLIC_SHOW_EDITORIAL_NOTES ?? "true").toLowerCase() !== "false";

/**
 * Where the inquiry form posts. Unset: the Node route /api/inquiry (Node hosting).
 * Static hosting (Hostinger): set to the PHP handler, e.g. "/inquiry.php".
 */
export const publicInquiryEndpoint = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT?.trim() || undefined;
export const inquiryEndpoint = publicInquiryEndpoint ?? "/api/inquiry";

/**
 * Google Analytics 4 measurement ID (e.g. "G-XXXXXXXXXX"). Unset: no analytics script and no consent banner.
 * Analytics loads only after the visitor accepts in the consent banner.
 */
const rawGa = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim().toUpperCase();
export const gaMeasurementId = rawGa && /^G-[A-Z0-9]{4,}$/.test(rawGa) ? rawGa : undefined;
