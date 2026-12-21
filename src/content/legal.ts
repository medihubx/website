/**
 * ===========================================================================
 *  LEGAL PAGE STRUCTURE — DRAFT, NOT LEGAL ADVICE
 * ===========================================================================
 *  These are section outlines with placeholder guidance, not a finished
 *  privacy policy or terms of use. They MUST be written or reviewed by a
 *  qualified legal adviser for every jurisdiction BX operates in before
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
  title: "Privacy policy",
  approved: false,
  sections: [
    { heading: "Who we are", body: ["[Legal entity name, registered address and contact details for privacy matters.]"] },
    {
      heading: "Information we collect",
      body: [
        "[Describe the information collected through this website, for example the details submitted in inquiry forms: name, organization, work email, optional phone number and message.]",
        "[Describe any analytics, cookies or server logs, if used.]",
      ],
    },
    { heading: "How we use information", body: ["[Purposes of processing, e.g. responding to inquiries, and the lawful basis where required.]"] },
    { heading: "Sharing and processors", body: ["[Service providers that process data on BX's behalf, e.g. hosting, email or CRM providers.]"] },
    { heading: "Retention", body: ["[How long inquiry data is kept and how it is deleted.]"] },
    { heading: "International transfers", body: ["[If applicable, where data is transferred and the safeguards used.]"] },
    { heading: "Your rights", body: ["[Rights available to individuals in the relevant jurisdictions and how to exercise them.]"] },
    { heading: "Contact", body: ["[How to contact BX about privacy, and any supervisory authority details if required.]"] },
  ],
};

export const termsOfUse: LegalDocument = {
  title: "Terms of use",
  approved: false,
  sections: [
    { heading: "About this website", body: ["[Identify the operator of the website and the purpose of the site: information and business inquiries only.]"] },
    {
      heading: "No offer to sell",
      body: [
        "[State that catalog content is for information only, that no products are sold through this website, and that availability, pricing and terms are confirmed separately in writing.]",
      ],
    },
    { heading: "No medical advice", body: ["[State that content on this website is not medical advice and should not be used to make clinical decisions.]"] },
    { heading: "Product information", body: ["[Explain that product descriptions are supplied by manufacturers or distributors and how errors are handled.]"] },
    { heading: "Intellectual property", body: ["[Ownership of site content and third-party trademarks.]"] },
    { heading: "Liability", body: ["[Limitation of liability, as advised by legal counsel.]"] },
    { heading: "Governing law", body: ["[Applicable law and jurisdiction.]"] },
    { heading: "Changes", body: ["[How changes to these terms are communicated.]"] },
  ],
};
