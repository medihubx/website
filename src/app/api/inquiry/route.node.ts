import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import { serverEnv } from "@/config/env";
import { inquiryTypes, organizationTypes, MIN_FILL_TIME_MS, parseInquiry, validateInquiry } from "@/lib/inquiry";

/**
 * INQUIRY INTEGRATION POINT (Node hosting only)
 * -------------------------------------------------------------------------
 * File is named route.node.ts so it is excluded from the static export used
 * for Hostinger; there, hosting/hostinger/inquiry.php does the same job.
 * Validates the inquiry and forwards it as JSON to INQUIRY_WEBHOOK_URL
 * (e.g. a CRM, helpdesk, Zapier/Make/n8n webhook, or your own service).
 *
 * If no webhook is configured the route responds 503 with { mode: "demo" }
 * and the form tells the visitor plainly that nothing was sent.
 * Nothing is stored or logged here — submissions contain personal data.
 *
 * SPAM PROTECTION
 * Built in: a hidden honeypot field and a minimum fill-time check.
 * Integration point: to add a CAPTCHA (e.g. Cloudflare Turnstile, hCaptcha,
 * reCAPTCHA), render its widget in InquiryForm, send its token with the
 * payload, and verify it in `verifySpamProtection` below with a server-side
 * secret. Add rate limiting at your host, CDN or WAF.
 */

export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 20_000;

export async function POST(request: Request) {
  if (!serverEnv.inquiryWebhookUrl) {
    return NextResponse.json(
      { mode: "demo", message: "Inquiry submission is not configured on this website. Nothing was sent." },
      { status: 503 },
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ message: "Your inquiry is too long." }, { status: 413 });
  }

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const input = parseInquiry(json);

  // Honeypot filled in or submitted implausibly fast: likely a bot. Respond generically without forwarding.
  if (!(await verifySpamProtection(input))) {
    return NextResponse.json({ message: "Your inquiry could not be accepted. Please try again, or contact us by email." }, { status: 400 });
  }

  const errors = validateInquiry(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ message: "Please correct the highlighted fields.", errors }, { status: 400 });
  }

  const payload = JSON.stringify({
    submittedAt: new Date().toISOString(),
    source: "medihubx-website",
    inquiry: {
      formType: input.formType,
      name: input.name.trim(),
      organization: input.organization.trim() || null,
      email: input.email.trim() || null,
      phone: input.phone.trim() || null,
      organizationType: input.organizationType || null,
      organizationTypeLabel: organizationTypes.find((o) => o.value === input.organizationType)?.label,
      inquiryType: input.inquiryType,
      inquiryTypeLabel: inquiryTypes.find((t) => t.value === input.inquiryType)?.label,
      interest: input.interest.trim() || null,
      message: input.message.trim() || null,
      consent: input.consent,
    },
  });

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (serverEnv.inquiryWebhookSecret) {
    headers["X-MedihubX-Signature"] = createHmac("sha256", serverEnv.inquiryWebhookSecret).update(payload).digest("hex");
  }

  try {
    const res = await fetch(serverEnv.inquiryWebhookUrl, {
      method: "POST",
      headers,
      body: payload,
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error(`Inquiry webhook responded with status ${res.status}`);
      return NextResponse.json({ message: "Your inquiry could not be delivered. Please try again shortly." }, { status: 502 });
    }
  } catch (error) {
    console.error("Inquiry webhook request failed", error instanceof Error ? error.message : error);
    return NextResponse.json({ message: "Your inquiry could not be delivered. Please try again shortly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

/**
 * Returns false for submissions that look automated. Extend this to verify a
 * CAPTCHA token if you add one (see the note at the top of this file).
 */
async function verifySpamProtection(input: ReturnType<typeof parseInquiry>): Promise<boolean> {
  if (input.website) return false;
  if (input.fillMs < MIN_FILL_TIME_MS) return false;
  return true;
}
