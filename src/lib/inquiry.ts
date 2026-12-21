/**
 * Inquiry form model and validation, shared by the browser form and the
 * /api/inquiry route handler so both apply identical rules.
 */

export const inquiryTypes = [
  { value: "quote", label: "Request a quote" },
  { value: "product", label: "Product information" },
  { value: "partnership", label: "Supply partnership" },
  { value: "general", label: "General inquiry" },
  { value: "media", label: "Media inquiry" },
] as const;

export type InquiryType = (typeof inquiryTypes)[number]["value"];

export function isInquiryType(v: unknown): v is InquiryType {
  return inquiryTypes.some((t) => t.value === v);
}

export interface InquiryInput {
  name: string;
  organization: string;
  email: string;
  phone: string;
  inquiryType: InquiryType | "";
  interest: string;
  message: string;
  consent: boolean;
  /** Honeypot — must stay empty. */
  website: string;
}

export type InquiryField = Exclude<keyof InquiryInput, "website">;
export type InquiryErrors = Partial<Record<InquiryField, string>>;

export const emptyInquiry: InquiryInput = {
  name: "",
  organization: "",
  email: "",
  phone: "",
  inquiryType: "",
  interest: "",
  message: "",
  consent: false,
  website: "",
};

const LIMITS = { name: 120, organization: 160, email: 254, phone: 40, interest: 200, message: 5000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{6,}$/;

export function validateInquiry(input: InquiryInput): InquiryErrors {
  const e: InquiryErrors = {};
  const name = input.name.trim();
  const org = input.organization.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const message = input.message.trim();

  if (!name) e.name = "Enter your full name.";
  else if (name.length > LIMITS.name) e.name = `Name must be ${LIMITS.name} characters or fewer.`;

  if (!org) e.organization = "Enter your organization's name.";
  else if (org.length > LIMITS.organization) e.organization = `Organization must be ${LIMITS.organization} characters or fewer.`;

  if (!email) e.email = "Enter your work email address.";
  else if (email.length > LIMITS.email || !EMAIL_RE.test(email)) e.email = "Enter an email address in the format name@organization.com.";

  if (phone && (phone.length > LIMITS.phone || !PHONE_RE.test(phone))) e.phone = "Enter a valid phone number, or leave this field empty.";

  if (!isInquiryType(input.inquiryType)) e.inquiryType = "Select the type of inquiry.";

  if (input.interest.trim().length > LIMITS.interest) e.interest = `Keep this to ${LIMITS.interest} characters or fewer.`;

  if (!message) e.message = "Tell us briefly what you need.";
  else if (message.length < 10) e.message = "Add a little more detail (at least 10 characters).";
  else if (message.length > LIMITS.message) e.message = `Message must be ${LIMITS.message} characters or fewer.`;

  if (!input.consent) e.consent = "Confirm that MedihubX may use these details to respond to your inquiry.";

  return e;
}

/** Parse an untrusted JSON body into an InquiryInput (server side). */
export function parseInquiry(body: unknown): InquiryInput {
  const r = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;
  const s = (k: string) => (typeof r[k] === "string" ? (r[k] as string) : "");
  const type = s("inquiryType");
  return {
    name: s("name"),
    organization: s("organization"),
    email: s("email"),
    phone: s("phone"),
    inquiryType: isInquiryType(type) ? type : "",
    interest: s("interest"),
    message: s("message"),
    consent: r.consent === true,
    website: s("website"),
  };
}

export const inquiryFieldOrder: InquiryField[] = [
  "name",
  "organization",
  "email",
  "phone",
  "inquiryType",
  "interest",
  "message",
  "consent",
];
