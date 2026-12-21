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
 */

export interface ContactDetails {
  email?: string;
  phone?: string;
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
  mapQuery: "Gera's Imperium Gateway A, Nashik Phata, Kasarwadi, Pimpri-Chinchwad, Pune, Maharashtra 411034",
};

export const siteConfig = {
  name: "MedihubX",
  /** Used in <title> and social cards. */
  tagline: "Medical supply sourcing and distribution coordination",
  description:
    "MedihubX connects medical product manufacturers, distributors and supply-chain partners with clinics, hospitals, pharmacies and other healthcare buyers.",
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
  },

  /** Office address — shown on Contact, About and in the footer, with a map. */
  address: officeAddress as PostalAddress | undefined,

  /** Contact channels — leave undefined until real, monitored channels exist. */
  contact: {
    email: undefined,
    phone: undefined,
    businessHours: undefined,
  } satisfies ContactDetails as ContactDetails,

  /** Official social accounts only. Leave empty until they exist. */
  social: [] as SocialLink[],

  /**
   * Regions MedihubX operates in. Product categories and claims must be reviewed
   * per region before launch (see README → "Before launch").
   * Example: [{ code: "IN-MH", name: "Maharashtra", enabledCategories: ["surgical-supplies"] }]
   */
  operatingRegions: [] as { code: string; name: string; enabledCategories: string[] }[],
} as const;

/** Google Maps links for the office address (no API key required). */
export function mapLinks(address: PostalAddress) {
  const q = encodeURIComponent(address.mapQuery);
  return {
    embed: `https://maps.google.com/maps?q=${q}&z=16&output=embed`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
    view: `https://www.google.com/maps/search/?api=1&query=${q}`,
  };
}

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/solutions", label: "Solutions" },
  { href: "/products", label: "Products" },
  { href: "/partners", label: "Supply partners" },
  { href: "/media", label: "Media hub" },
] as const;

export const footerNavigation = {
  company: [
    { href: "/about", label: "About MedihubX" },
    { href: "/solutions", label: "Solutions" },
    { href: "/media", label: "Media hub" },
  ],
  work: [
    { href: "/products", label: "Product catalog" },
    { href: "/contact?type=quote", label: "Request a quote" },
    { href: "/partners", label: "Become a supply partner" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms of use" },
  ],
} as const;
