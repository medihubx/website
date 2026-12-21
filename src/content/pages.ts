/**
 * ===========================================================================
 *  EDITABLE PAGE COPY
 * ===========================================================================
 *  All marketing copy lives here so MedihubX can review and edit it in one place.
 *  The copy is deliberately neutral: it describes what MedihubX does without
 *  claiming scale, history, coverage, delivery times, licences or
 *  certifications. Items marked `needsConfirmation: true` are shown with a
 *  "Needs confirmation" label (while editorial notes are enabled) until MedihubX
 *  confirms the capability and sets the flag to false.
 */

export interface CopyItem {
  title: string;
  body: string;
  needsConfirmation?: boolean;
}

export const homeCopy = {
  hero: {
    eyebrow: "Medical supply sourcing & distribution",
    title: "Connecting healthcare buyers with the supply chain behind them.",
    body: "MedihubX works between medical product manufacturers, distributors and supply partners on one side, and clinics, hospitals, pharmacies and other healthcare buyers on the other — helping each find, source and coordinate the products they need.",
  },
  categoriesIntro: {
    title: "Product categories",
    body: "Browse the categories MedihubX sources. Availability, specifications and terms are always confirmed directly with MedihubX.",
  },
  services: {
    title: "What MedihubX does",
    body: "Three ways MedihubX supports buyers and supply partners.",
  },
  process: {
    title: "How an inquiry works",
    body: "There is no online checkout. Every request is reviewed by the MedihubX team.",
    steps: [
      { title: "Send an inquiry", body: "Tell us which products or categories you need, or what you can supply, using the inquiry form." },
      { title: "MedihubX reviews the request", body: "We review the details and may ask follow-up questions about specifications, quantities or documentation." },
      { title: "Availability and terms confirmed", body: "MedihubX confirms what can be sourced and the applicable terms directly with you before anything proceeds." },
    ] satisfies CopyItem[],
  },
  partners: {
    title: "For manufacturers and distributors",
    body: "MedihubX is interested in hearing from manufacturers, distributors and other supply-chain organisations that serve healthcare buyers. Tell us about your organisation and product range.",
  },
} as const;

export const services: (CopyItem & { slug: string; audience: "buyers" | "partners" | "both" })[] = [
  {
    slug: "sourcing",
    title: "Product sourcing",
    body: "Help locating medicines, surgical supplies, medical equipment and consumables through manufacturers and distributors MedihubX works with.",
    audience: "buyers",
  },
  {
    slug: "distribution",
    title: "Distribution coordination",
    body: "Coordinating between suppliers and buyers on order details, documentation and handover so the supply process is clear for both sides.",
    audience: "both",
    needsConfirmation: true,
  },
  {
    slug: "partnership",
    title: "Supply-chain partnership",
    body: "A route for manufacturers and distributors to present their product ranges to healthcare buyers through MedihubX.",
    audience: "partners",
  },
];

export const aboutCopy = {
  intro: {
    eyebrow: "About MedihubX",
    title: "A dependable link between medical suppliers and healthcare providers.",
    body: "MedihubX is a medical supply-chain company based in Pune, Maharashtra. We connect the organisations that make and distribute medical products with the clinics, hospitals and pharmacies that rely on them.",
  },
  overview: {
    title: "Who we are",
    paragraphs: [
      "MedihubX is the trading name of Medihubx Private Limited, a private company incorporated in India on 16 September 2026 and registered with the Registrar of Companies, Pune.",
      "We work across medicines, surgical products and materials, medical equipment and healthcare consumables — helping buyers find what they need, and helping manufacturers and distributors reach the healthcare organisations they serve.",
      "Every requirement is handled directly by our team. There is no online checkout: we understand the request, work with suitable supply partners and confirm availability and terms in writing before anything proceeds.",
    ],
  },
  purpose: {
    mission: {
      title: "Our mission",
      body: "To make sourcing medical products simpler, clearer and more dependable for healthcare providers and the suppliers who serve them.",
    },
    vision: {
      title: "Our vision",
      body: "To be a trusted partner in the healthcare supply chain, known for responsible conduct, transparent communication and long-term relationships.",
    },
  },
  /** Company values — edit to match what the directors have agreed. */
  values: [
    { title: "Integrity", body: "We are honest about what we can supply and confirm every commitment in writing." },
    { title: "Responsibility", body: "We respect the obligations that come with handling healthcare products." },
    { title: "Partnership", body: "We build long-term working relationships with buyers and suppliers alike." },
    { title: "Responsiveness", body: "We aim to answer inquiries promptly and keep people informed at each step." },
  ] satisfies CopyItem[],
  leadership: {
    title: "Leadership",
    body: "MedihubX is led by a board of four directors who share a commitment to responsible, transparent healthcare supply.",
  },
} as const;

export const solutionsCopy = {
  intro: {
    title: "Solutions",
    body: "MedihubX supports two groups: healthcare buyers looking for products, and supply partners looking to reach them.",
  },
  buyers: {
    title: "For medical buyers",
    body: "Clinics, hospitals, pharmacies and other healthcare organisations.",
    items: [
      { title: "Product sourcing", body: "Share the products, specifications and quantities you need and MedihubX will look for suitable sources." },
      { title: "Quote requests", body: "Request a quote for specific products or categories. Terms are confirmed directly by MedihubX." },
      { title: "Ongoing supply coordination", body: "Discuss recurring requirements with MedihubX to agree how ongoing orders will be handled.", needsConfirmation: true },
    ] satisfies CopyItem[],
  },
  partners: {
    title: "For supply partners",
    body: "Manufacturers, distributors and other supply-chain organisations.",
    items: [
      { title: "Reach healthcare buyers", body: "Introduce your product range to the buyers MedihubX works with." },
      { title: "Catalog listing", body: "Agreed products can be listed in the MedihubX catalog using information you supply and approve." },
      { title: "Distribution coordination", body: "Work with MedihubX on order handover, documentation and communication with buyers.", needsConfirmation: true },
    ] satisfies CopyItem[],
  },
  scopeNote:
    "The services described here are an outline. Specific scope, regions served, timelines and any regulatory responsibilities are agreed individually and confirmed in writing.",
} as const;

export const partnersCopy = {
  intro: {
    title: "Become a supply partner",
    body: "MedihubX works with manufacturers, distributors and other supply-chain organisations that serve healthcare buyers. If your organisation would like to work with MedihubX, start a conversation here.",
  },
  audiences: [
    { title: "Manufacturers", body: "Organisations that produce medicines, surgical products, medical equipment or consumables." },
    { title: "Distributors", body: "Organisations that hold and distribute medical products to healthcare buyers." },
    { title: "Other supply-chain partners", body: "Logistics, warehousing and other service providers in the medical supply chain." },
  ] satisfies CopyItem[],
  whatToInclude: [
    "Your organisation's name and the countries or regions you operate in",
    "The product categories you manufacture or distribute",
    "Relevant registrations or documentation you can provide on request",
    "The best contact person for follow-up",
  ],
} as const;

export const contactCopy = {
  intro: {
    title: "Contact MedihubX",
    body: "Request a quote, ask about a product, or start a partnership conversation. MedihubX confirms availability, terms and next steps directly with you.",
  },
  disclaimer:
    "This form is for business inquiries only. MedihubX does not provide medical advice, and cannot advise on whether a product is suitable for a particular patient or use.",
} as const;
