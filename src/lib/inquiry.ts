/**
 * Inquiry form model and validation, shared by the browser form and the
 * /api/inquiry route handler so both apply identical rules.
 */

export const inquiryTypes = [
  { value: "pharmaceutical-supply", label: "Pharmaceutical supply" },
  { value: "medical-supplies", label: "Medical supplies" },
  { value: "hospital-procurement", label: "Hospital procurement" },
  { value: "pharmacy-supply", label: "Pharmacy supply" },
  { value: "warehouse-inventory", label: "Warehouse / inventory solutions" },
  { value: "technology-platform", label: "Technology platform" },
  { value: "partnership", label: "Supply partnership" },
  { value: "general", label: "General inquiry" },
] as const;

export type InquiryType = (typeof inquiryTypes)[number]["value"];

export function isInquiryType(v: unknown): v is InquiryType {
  return inquiryTypes.some((t) => t.value === v);
}

export const organizationTypes = [
  { value: "hospital", label: "Hospital" },
  { value: "pharmacy", label: "Pharmacy" },
  { value: "healthcare-institution", label: "Healthcare institution" },
  { value: "distributor", label: "Pharmaceutical distributor" },
  { value: "manufacturer-supplier", label: "Manufacturer / supplier" },
  { value: "other", label: "Other" },
] as const;

export type OrganizationType = (typeof organizationTypes)[number]["value"];

export function isOrganizationType(v: unknown): v is OrganizationType {
  return organizationTypes.some((o) => o.value === v);
}

/** Inquiry category to pre-select when someone inquires about a product in a given catalog category. */
export function productInquiryType(categorySlug: string): InquiryType {
  switch (categorySlug) {
    case "medicines":
      return "pharmaceutical-supply";
    case "surgical-supplies":
    case "consumables":
    case "medical-equipment":
      return "medical-supplies";
    case "hospital-supplies":
      return "hospital-procurement";
    default:
      return "general";
  }
}

/** Minimum time (ms) between the form rendering and submission; faster posts are treated as automated. */
export const MIN_FILL_TIME_MS = 2500;

/**
 * "full": Contact and Supply Partners pages. "quick": the "Get a Quote" pop-up, which asks only for
 * name, contact number, what is needed and consent; everything else is optional.
 */
export type InquiryFormType = "full" | "quick";

export interface InquiryInput {
  /** Which form sent this; decides which fields are required. */
  formType: InquiryFormType;
  name: string;
  organization: string;
  email: string;
  phone: string;
  inquiryType: InquiryType | "";
  organizationType: OrganizationType | "";
  interest: string;
  message: string;
  consent: boolean;
  /** Honeypot — must stay empty. */
  website: string;
  /**
   * Milliseconds between the form becoming interactive and submission, measured
   * on the visitor's own clock (so clock differences with the server don't matter).
   */
  fillMs: number;
}

export type InquiryField = Exclude<keyof InquiryInput, "website" | "fillMs" | "formType">;
export type InquiryErrors = Partial<Record<InquiryField, string>>;

export const emptyInquiry: InquiryInput = {
  formType: "full",
  name: "",
  organization: "",
  email: "",
  phone: "",
  inquiryType: "",
  organizationType: "",
  interest: "",
  message: "",
  consent: false,
  website: "",
  fillMs: 0,
};

const LIMITS = { name: 120, organization: 160, email: 254, phone: 40, interest: 200, message: 5000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{6,}$/;

/** Fields a visitor must fill in, per form. Message is optional on every form. */
export function requiredFields(formType: InquiryFormType): InquiryField[] {
  return formType === "quick"
    ? ["name", "phone", "inquiryType", "consent"]
    : ["name", "organization", "email", "organizationType", "inquiryType", "consent"];
}

export function validateInquiry(input: InquiryInput): InquiryErrors {
  const e: InquiryErrors = {};
  const required = new Set(requiredFields(input.formType));
  const name = input.name.trim();
  const org = input.organization.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const message = input.message.trim();

  if (!name) e.name = "Enter your full name.";
  else if (name.length > LIMITS.name) e.name = `Name must be ${LIMITS.name} characters or fewer.`;

  if (!org) {
    if (required.has("organization")) e.organization = "Enter your organization's name.";
  } else if (org.length > LIMITS.organization) e.organization = `Organization must be ${LIMITS.organization} characters or fewer.`;

  if (!email) {
    if (required.has("email")) e.email = "Enter your business email address.";
  } else if (email.length > LIMITS.email || !EMAIL_RE.test(email)) e.email = "Enter an email address in the format name@organization.com.";

  if (!phone) {
    if (required.has("phone")) e.phone = "Enter a contact number so our team can call you back.";
  } else if (phone.length > LIMITS.phone || !PHONE_RE.test(phone)) {
    e.phone = required.has("phone") ? "Enter a valid contact number, e.g. +91 98765 43210." : "Enter a valid phone number, or leave this field empty.";
  }

  if (!isInquiryType(input.inquiryType)) e.inquiryType = "Select an inquiry category.";

  if (input.organizationType ? !isOrganizationType(input.organizationType) : required.has("organizationType"))
    e.organizationType = "Select your type of organization.";

  if (input.interest.trim().length > LIMITS.interest) e.interest = `Keep this to ${LIMITS.interest} characters or fewer.`;

  if (message.length > LIMITS.message) e.message = `Message must be ${LIMITS.message} characters or fewer.`;

  if (!input.consent) e.consent = "Confirm that MedihubX may use these details to respond to your inquiry.";

  return e;
}

/** Parse an untrusted JSON body into an InquiryInput (server side). */
export function parseInquiry(body: unknown): InquiryInput {
  const r = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;
  const s = (k: string) => (typeof r[k] === "string" ? (r[k] as string) : "");
  const type = s("inquiryType");
  const orgType = s("organizationType");
  return {
    formType: r.formType === "quick" ? "quick" : "full",
    name: s("name"),
    organization: s("organization"),
    email: s("email"),
    phone: s("phone"),
    inquiryType: isInquiryType(type) ? type : "",
    organizationType: isOrganizationType(orgType) ? orgType : "",
    interest: s("interest"),
    message: s("message"),
    consent: r.consent === true,
    website: s("website"),
    fillMs: typeof r.fillMs === "number" && Number.isFinite(r.fillMs) ? r.fillMs : 0,
  };
}

export const inquiryFieldOrder: InquiryField[] = [
  "name",
  "organization",
  "email",
  "phone",
  "organizationType",
  "inquiryType",
  "interest",
  "message",
  "consent",
];
