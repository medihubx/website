import { siteUrl } from "@/config/public-env";
import { phoneNumbers, siteConfig } from "@/config/site";
import { serviceLocations } from "@/content/locations";

/**
 * Company (Organization) and WebSite structured data. Rendered on the home page, as Google recommends;
 * other pages refer to the organisation by its @id. Every value comes from verified company configuration.
 */
const { address, company } = siteConfig;
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteConfig.name,
  alternateName: [siteConfig.legalName, "MedihubX Pvt Ltd"],
  legalName: siteConfig.legalName,
  url: siteUrl,
  logo: `${siteUrl}/brand/logo-mark-512.png`,
  description: siteConfig.description,
  foundingDate: company.incorporationDate,
  identifier: [
    { "@type": "PropertyValue", propertyID: "CIN", value: company.cin },
    ...company.drugLicences.map((l) => ({ "@type": "PropertyValue", propertyID: `Drug licence (${l.form})`, value: l.number })),
  ],
  ...(company.gstin ? { taxID: company.gstin } : {}),
  // Focus markets approved by MedihubX (supply confirmed per inquiry; no premises outside Pune).
  areaServed: [
    { "@type": "State", name: "Maharashtra", containedInPlace: { "@type": "Country", name: "India" } },
    ...serviceLocations.flatMap((l) => l.cities).map((name) => ({ "@type": "City", name })),
  ],
  // Subject areas the company works in (descriptive, not a claim of licences or coverage).
  knowsAbout: [
    "Pharmaceutical distribution",
    "Healthcare supply chain",
    "Medical and surgical consumables",
    "Hospital procurement",
    "Pharmacy supply",
    "Pharmaceutical warehouse and inventory management",
  ],
  ...(address
    ? {
        address: {
          "@type": "PostalAddress",
          streetAddress: address.lines.slice(0, 2).join(", "),
          addressLocality: address.locality,
          addressRegion: address.region,
          postalCode: address.postalCode,
          addressCountry: address.countryCode,
        },
      }
    : {}),
  ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
  ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
  ...(phoneNumbers().length
    ? {
        contactPoint: phoneNumbers().map((telephone) => ({
          "@type": "ContactPoint",
          telephone,
          contactType: "customer service",
          areaServed: "IN",
        })),
      }
    : {}),
  ...(siteConfig.social.length ? { sameAs: siteConfig.social.map((s) => s.href) } : {}),
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: siteConfig.name,
  url: siteUrl,
  inLanguage: "en-IN",
  publisher: { "@id": `${siteUrl}/#organization` },
};

