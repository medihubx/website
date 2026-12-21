/**
 * ===========================================================================
 *  BX COMPANY CONFIGURATION — the single place for company-specific facts.
 * ===========================================================================
 *
 *  Every value here is either neutral placeholder copy or intentionally empty.
 *  Do not add claims (licences, certifications, regions, delivery times,
 *  customer numbers, partners) until they have been verified by BX.
 *
 *  Empty contact fields are simply not rendered anywhere on the site.
 */

export interface ContactDetails {
  email?: string;
  phone?: string;
  /** Multi-line postal address. */
  address?: string[];
  businessHours?: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "BX",
  /** Used in <title> and social cards. */
  tagline: "Medical supply sourcing and distribution coordination",
  description:
    "BX connects medical product manufacturers, distributors and supply-chain partners with clinics, hospitals, pharmacies and other healthcare buyers.",
  /** Legal entity name for the footer and legal pages. Leave empty until confirmed. */
  legalName: "",

  /** Contact details — leave undefined until real, monitored channels exist. */
  contact: {
    email: undefined,
    phone: undefined,
    address: undefined,
    businessHours: undefined,
  } satisfies ContactDetails as ContactDetails,

  /** Official social accounts only. Leave empty until they exist. */
  social: [] as SocialLink[],

  /**
   * Regions BX operates in. Product categories and claims must be reviewed
   * per region before launch (see README → "Launch review").
   * Example: [{ code: "XX", name: "Region name", enabledCategories: ["surgical-supplies"] }]
   */
  operatingRegions: [] as { code: string; name: string; enabledCategories: string[] }[],
} as const;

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
    { href: "/about", label: "About BX" },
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
