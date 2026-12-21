import "server-only";
import { publicInquiryEndpoint } from "./public-env";

/**
 * Server-side environment configuration. Read once, typed, and validated.
 * Public (browser-visible) values are in src/config/public-env.ts.
 */

function bool(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value === "") return fallback;
  return value.toLowerCase() === "true";
}

const rawSource = (process.env.CONTENT_SOURCE ?? "demo").toLowerCase();

export const serverEnv = {
  contentSource: (rawSource === "api" ? "api" : "demo") as "demo" | "api",
  contentApiUrl: process.env.CONTENT_API_URL?.replace(/\/+$/, "") || undefined,
  contentApiToken: process.env.CONTENT_API_TOKEN || undefined,
  contentRevalidateSeconds: Number.parseInt(process.env.CONTENT_REVALIDATE_SECONDS ?? "300", 10) || 300,
  inquiryWebhookUrl: process.env.INQUIRY_WEBHOOK_URL || undefined,
  inquiryWebhookSecret: process.env.INQUIRY_WEBHOOK_SECRET || undefined,
  allowIndexing: bool(process.env.ALLOW_INDEXING, false),
  /** Search engine ownership tokens (the "content" value of the meta tag each tool gives you). */
  googleSiteVerification: process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined,
  bingSiteVerification: process.env.BING_SITE_VERIFICATION?.trim() || undefined,
};

/** True when a real submission path exists: the Node webhook route, or a static-host endpoint (PHP handler). */
export const inquirySubmissionEnabled = Boolean(serverEnv.inquiryWebhookUrl) || Boolean(publicInquiryEndpoint);
