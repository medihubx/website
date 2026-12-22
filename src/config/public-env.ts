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

/** Default MedihubX Google Tag Manager container (public ID, safe in the browser). */
export const DEFAULT_GTM_CONTAINER_ID = "GTM-PVZDP7NH";

/**
 * Google Tag Manager container ID (e.g. "GTM-XXXXXXX"). Defaults to the MedihubX container.
 * Set NEXT_PUBLIC_GTM_ID to another container, or to "off" to disable GTM.
 * Like GA4, GTM loads only after the visitor accepts in the consent banner.
 */
const rawGtm = process.env.NEXT_PUBLIC_GTM_ID?.trim().toUpperCase();
export const gtmContainerId: string | undefined =
  rawGtm === "OFF" ? undefined : rawGtm && /^GTM-[A-Z0-9]{4,}$/.test(rawGtm) ? rawGtm : DEFAULT_GTM_CONTAINER_ID;

/** True when any tag manager or analytics ID is active (shows the consent banner). */
export const analyticsEnabled = Boolean(gaMeasurementId || gtmContainerId);
