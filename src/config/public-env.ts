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
