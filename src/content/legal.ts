import { siteConfig } from "@/config/site";
/**
 * ===========================================================================
 *  LEGAL PAGE STRUCTURE — DRAFT, NOT LEGAL ADVICE
 * ===========================================================================
 *  These are section outlines with placeholder guidance, not a finished
 *  privacy policy or terms of use. They MUST be written or reviewed by a
 *  qualified legal adviser for every jurisdiction MedihubX operates in before
 *  launch. Set `approved: true` and `lastUpdated` only after that review —
 *  until then each page shows a prominent "Draft" notice.
 */

export interface LegalSection {
  heading: string;
  /** Placeholder guidance for the author. Replace with approved text. */
  body: string[];
}

export interface LegalDocument {
  title: string;
  approved: boolean;
  /** ISO date of the approved version. */
  lastUpdated?: string;
  sections: LegalSection[];
}

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  approved: false,
  sections: [
    {
      heading: "Who we are",
      body: [
        "This website is operated by Medihubx Private Limited (CIN U86100PN2026PTC260375), Office No. 509, 5th Floor, A-Building, Gera Imperium Gateway, near Nashik Phata Metro Station, Kasarwadi, Pimpri-Chinchwad, Pune, Maharashtra 411034, India.",
        "[Add the contact email for privacy matters, and a Grievance Officer if required under applicable Indian law.]",
      ],
    },
    {
      heading: "Information we collect",
      body: [
        "[Describe the information collected through this website, for example the details submitted in inquiry forms: name, organization, work email, optional phone number and message.]",
        "[Describe any analytics, cookies or server logs, if used.]",
        "[The Contact and About pages embed a Google Map. Loading it sends the visitor's IP address and browser information to Google. Describe this and link to Google's privacy policy.]",
      ],
    },
    { heading: "How we use information", body: ["[Purposes of processing, e.g. responding to inquiries, and the lawful basis where required.]"] },
    { heading: "Sharing and processors", body: ["[Service providers that process data on MedihubX's behalf, e.g. hosting, email or CRM providers.]"] },
    { heading: "Retention", body: ["[How long inquiry data is kept and how it is deleted.]"] },
    { heading: "International transfers", body: ["[If applicable, where data is transferred and the safeguards used.]"] },
    { heading: "Your rights", body: ["[Rights available to individuals in the relevant jurisdictions and how to exercise them.]"] },
    { heading: "Contact", body: ["[How to contact MedihubX about privacy, and any supervisory authority details if required.]"] },
  ],
};

export const termsOfUse: LegalDocument = {
  title: "Terms and conditions",
  approved: false,
  sections: [
    {
      heading: "Website usage",
      body: [
        "This website is operated by Medihubx Private Limited (CIN U86100PN2026PTC260375), a company incorporated in India.",
        "[State the purpose of the site — information about MedihubX's pharmaceutical distribution and healthcare supply-chain services, and business inquiries — and the conditions of acceptable use.]",
      ],
    },
    {
      heading: "Intellectual property",
      body: ["[Ownership of website content, the MedihubX name and logo, licensed photography, and third-party trademarks.]"],
    },
    {
      heading: "Business inquiries",
      body: [
        "[State that submitting an inquiry does not create an order, contract or commitment, and that any supply or services are subject to separate written terms.]",
      ],
    },
    {
      heading: "Product information",
      body: [
        "[State that catalog content is for information only, that no products are sold through this website, that availability, pricing and terms are confirmed separately in writing, and that descriptions are supplied by manufacturers, distributors or vendors.]",
        "[State that content on this website is not medical advice and must not be used to make clinical decisions.]",
      ],
    },
    {
      heading: "Third-party links",
      body: ["[Responsibility for linked third-party websites and services, including embedded maps.]"],
    },
    { heading: "Liability", body: ["[Limitation of liability, as advised by legal counsel.]"] },
    { heading: "Governing law", body: ["[Applicable law and jurisdiction — e.g. the laws of India and courts at Pune, as advised by legal counsel.]"] },
    {
      heading: "Contact information",
      body: [
        [
          siteConfig.legalName,
          siteConfig.address?.lines.join(", "),
          siteConfig.contact.email && `Email: ${siteConfig.contact.email}`,
          siteConfig.contact.phone && `Phone: ${siteConfig.contact.phone}`,
        ]
          .filter(Boolean)
          .join(". ") + ".",
      ],
    },
  ],
};
