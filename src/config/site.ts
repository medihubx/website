import type { IconName } from "@/components/Icon";
/**
 * ===========================================================================
 *  MEDIHUBX COMPANY CONFIGURATION — the single place for company-specific facts.
 * ===========================================================================
 *
 *  Statutory details below were supplied by the company (MCA records).
 *  Do not add further claims (licences, certifications, regions, delivery
 *  times, customer numbers, partners) until they have been verified.
 *
 *  Empty contact fields are simply not rendered anywhere on the site.
 *
 *  Optional environment overrides (set at build time, see .env.example):
 *    NEXT_PUBLIC_COMPANY_NAME, NEXT_PUBLIC_COMPANY_EMAIL, NEXT_PUBLIC_COMPANY_PHONE, NEXT_PUBLIC_COMPANY_PHONE_2
 *  The structured address is edited here, not through an environment variable.
 */

/** Trimmed public env value, or undefined when unset/blank. */
function publicEnv(value: string | undefined): string | undefined {
  const v = value?.trim();
  return v ? v : undefined;
}

export interface ContactDetails {
  email?: string;
  /** Main phone number (display format). */
  phone?: string;
  /** Second phone number (display format), shown alongside the main one. */
  phone2?: string;
  /** WhatsApp Business number (display format) for click-to-chat. */
  whatsapp?: string;
  businessHours?: string;
}

export interface PostalAddress {
  /** Display lines, in order. */
  lines: string[];
  locality: string;
  region: string;
  postalCode: string;
  country: string;
  countryCode: string;
  /** Text used to locate the office on Google Maps. */
  mapQuery: string;
  /** Google Maps embed URL of the official Google Business Profile listing (shown on the map). */
  mapEmbedUrl?: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

const officeAddress: PostalAddress = {
  lines: [
    "Office No. 509, 5th Floor, A-Building",
    "Gera Imperium Gateway, near Nashik Phata Metro Station",
    "Kasarwadi, Pimpri-Chinchwad",
    "Pune, Maharashtra 411034",
  ],
  locality: "Pimpri-Chinchwad, Pune",
  region: "Maharashtra",
  postalCode: "411034",
  country: "India",
  countryCode: "IN",
  mapQuery: "MedihubX Private Limited, Gera Imperium Gateway, Kasarwadi, Pimpri-Chinchwad, Pune, Maharashtra 411034",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121038.18718170756!2d73.7518284461311!3d18.55404052519544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b905779a83d5%3A0xb956c51425972d8e!2sMedihubX%20Private%20Limited!5e0!3m2!1sen!2sin!4v1797951709919!5m2!1sen!2sin",
};

export const siteConfig = {
  name: publicEnv(process.env.NEXT_PUBLIC_COMPANY_NAME) ?? "MedihubX",
  /** Used in <title> and social cards. */
  tagline: "Pharmaceutical distribution & healthcare supply chain solutions",
  description:
    "MedihubX is a pharmaceutical distribution and healthcare supply-chain company connecting pharmacies, hospitals, healthcare institutions and supply partners through medicines distribution, medical supplies, warehouse and inventory management, and technology-enabled order coordination.",
  /** Registered legal entity name, shown in the footer, legal pages and structured data. */
  legalName: "Medihubx Private Limited",

  /** Statutory company information (Ministry of Corporate Affairs records). */
  company: {
    cin: "U86100PN2026PTC260375",
    registrationNumber: "260375",
    /** ISO date of incorporation. */
    incorporationDate: "2026-09-16",
    registrar: "Registrar of Companies, Pune",
    companyClass: "Private company",
    companyCategory: "Non-government company",
    authorisedCapital: "₹1,00,000",
    paidUpCapital: "₹1,00,000",
    /** Set to true to list authorised and paid-up capital on the About page. */
    showShareCapital: false,
    /**
     * GSTIN (15 characters). Leave undefined until confirmed; when set it appears in the company
     * details on the About page and as taxID in the Organization structured data.
     */
    gstin: undefined as string | undefined,
    /**
     * Drug licences issued by FDA Maharashtra (wholesale licences under the Drugs and Cosmetics
     * Rules, e.g. Form 20B / 21B). Add each only after it is issued and verified, e.g.
     * { form: "Form 20B", number: "…", validUntil: "2031-12-31" }. Nothing is shown while the list is empty.
     */
    drugLicences: [] as { form: string; number: string; validUntil?: string }[],
  },

  /** Office address — shown on Contact, About and in the footer, with a map. */
  address: officeAddress as PostalAddress | undefined,

  /** Contact channels — leave undefined until real, monitored channels exist. */
  contact: {
    email: publicEnv(process.env.NEXT_PUBLIC_COMPANY_EMAIL) ?? "info@medihubx.com",
    /** Display format. The tel: link is derived from it. */
    phone: publicEnv(process.env.NEXT_PUBLIC_COMPANY_PHONE) ?? "+91 70406 36354",
    phone2: publicEnv(process.env.NEXT_PUBLIC_COMPANY_PHONE_2) ?? "+91 94200 05362",
    /** Click-to-chat number. Must be a WhatsApp (Business) number that someone monitors. */
    whatsapp: publicEnv(process.env.NEXT_PUBLIC_COMPANY_WHATSAPP) ?? "+91 94200 05362",
    businessHours: undefined,
  } satisfies ContactDetails as ContactDetails,

  /** Official social accounts only. Leave empty until they exist. */
  social: [
    { label: "Instagram", href: "https://www.instagram.com/medihubx/" },
  ] as SocialLink[],

  /**
   * Regions MedihubX operates in. Product categories and claims must be reviewed
   * per region before launch (see README → "Before launch").
   * Example: [{ code: "IN-MH", name: "Maharashtra", enabledCategories: ["surgical-supplies"] }]
   */
  operatingRegions: [] as { code: string; name: string; enabledCategories: string[] }[],
} as const;

/** tel: link value, e.g. "+91 70406 36354" -> "tel:+917040636354". */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** Default first message for WhatsApp chats started from the website. */
export const whatsappGreeting = "Hello MedihubX, I would like to discuss a supply requirement.";

/** wa.me click-to-chat link, e.g. "+91 94200 05362" -> "https://wa.me/919420005362?text=…". */
export function whatsappHref(number: string, text: string = whatsappGreeting): string {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

/** All configured phone numbers, main number first. */
export function phoneNumbers(contact: ContactDetails = siteConfig.contact): string[] {
  return [contact.phone, contact.phone2].filter((p): p is string => Boolean(p));
}

/** Google Maps links for the office address (no API key required). */
export function mapLinks(address: PostalAddress) {
  const q = encodeURIComponent(address.mapQuery);
  return {
    embed: `https://maps.google.com/maps?q=${q}&z=16&output=embed`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
    view: `https://www.google.com/maps/search/?api=1&query=${q}`,
  };
}

export interface NavLink {
  href: string;
  label: string;
  /** Short description shown in dropdown menus. */
  description?: string;
  /** Icon shown in the Solutions menu. */
  icon?: IconName;
  /** Shorter label used in the desktop bar on narrower laptop screens. */
  shortLabel?: string;
}

export interface NavItem extends NavLink {
  /** Dropdown entries. The parent href is used for active-state matching. */
  children?: NavLink[];
  /** Hidden in the desktop bar (the logo already links home). Still in the mobile menu. */
  mobileOnly?: boolean;
}

export const navigation: NavItem[] = [
  { href: "/", label: "Home", mobileOnly: true },
  { href: "/about", label: "About Us" },
  {
    href: "/solutions",
    label: "Solutions",
    children: [
      { href: "/solutions/pharmaceutical-distribution", label: "Pharmaceutical Distribution", description: "Medicine sourcing and distribution coordination", icon: "pill" },
      { href: "/solutions/medical-supplies", label: "Medical & Surgical Supplies", description: "Consumables, surgical products and equipment", icon: "box" },
      { href: "/solutions/hospitals-pharmacies", label: "Hospital & Pharmacy Solutions", description: "Procurement, ordering and supply coordination", icon: "hospital" },
      { href: "/solutions/warehouse-inventory", label: "Warehouse & Inventory Management", description: "Stock records, allocation and replenishment", icon: "warehouse" },
      { href: "/service-areas", label: "Service Areas in Maharashtra", description: "Pune, Nashik, Kolhapur, Jalgaon and other focus markets", icon: "pin" },
    ],
  },
  { href: "/technology", label: "Technology Platform", shortLabel: "Technology" },
  { href: "/products", label: "Products" },
  { href: "/partners", label: "Supply Partners" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact Us", mobileOnly: true },
];

/** Primary call to action (header button). */
export const primaryCta = { href: "/partners#partner-inquiry", label: "Become a Supply Partner", shortLabel: "Become a Partner" } as const;
/** Secondary call to action (top bar, mobile menu). */
export const secondaryCta = { href: "/contact?type=general", label: "Request an Inquiry" } as const;

export const footerNavigation = {
  solutions: [
    { href: "/solutions/pharmaceutical-distribution", label: "Pharmaceutical Distribution" },
    { href: "/solutions/medical-supplies", label: "Medical & Surgical Supplies" },
    { href: "/solutions/hospitals-pharmacies", label: "Hospitals & Pharmacies" },
    { href: "/solutions/warehouse-inventory", label: "Warehouse & Inventory" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/service-areas", label: "Service Areas" },
    { href: "/technology", label: "Technology Platform", shortLabel: "Technology" },
    { href: "/products", label: "Products" },
    { href: "/partners", label: "Supply Partners" },
    { href: "/insights", label: "Insights" },
  ],
  legal: [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-and-conditions", label: "Terms and Conditions" },
  ],
} as const;
