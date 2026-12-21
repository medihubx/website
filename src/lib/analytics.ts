/**
 * Privacy-safe event tracking for business inquiries.
 * Events go to Google Analytics 4 only when it is configured AND the visitor has accepted analytics.
 * Never pass personal data here: no names, emails, phone numbers, organisation names or message text.
 */

export type AnalyticsEvent =
  /** Inquiry or partner form accepted by the server. */
  | "generate_lead"
  /** Visitor tapped a phone number. */
  | "click_phone"
  /** Visitor tapped the email address. */
  | "click_email"
  /** Visitor clicked a main call-to-action button. */
  | "click_cta"
  /** Visitor opened the product inquiry from a product page. */
  | "product_inquiry"
  /** Visitor opened a WhatsApp chat. */
  | "click_whatsapp"
  /** Visitor opened the quick enquiry form. */
  | "open_lead_form";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const CONSENT_KEY = "mhx-analytics-consent";

export function hasAnalyticsConsent(): boolean {
  try {
    return window.localStorage.getItem(CONSENT_KEY) === "granted";
  } catch {
    return false;
  }
}

export function track(event: AnalyticsEvent, params: Params = {}): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function" || !hasAnalyticsConsent()) return;
  const clean: Params = {};
  for (const [k, v] of Object.entries(params)) if (v !== undefined) clean[k] = typeof v === "string" ? v.slice(0, 100) : v;
  window.gtag("event", event, clean);
}
