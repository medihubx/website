/**
 * ===========================================================================
 *  EDITABLE PAGE COPY
 * ===========================================================================
 *  All marketing copy lives here so MedihubX can review and edit it in one place.
 *  The copy is deliberately neutral: it describes what MedihubX does without
 *  claiming scale, history, coverage, delivery times, fleet, licences or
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
  /** Search title and description (see SEO/KEYWORD-RESEARCH.md for the keyword map). */
  seo: {
    title: "Pharmaceutical Distribution Company in Pune | MedihubX",
    description:
      "MedihubX is a Pune-based pharmaceutical distribution company supplying medicines and medical supplies to hospitals and pharmacies across Maharashtra.",
  },
  hero: {
    eyebrow: "Pune, Maharashtra · B2B pharmaceutical distribution",
    title: "Pharmaceutical Distribution & Healthcare Supply Chain Solutions",
    body: "From our office in Pimpri-Chinchwad, Pune, MedihubX connects pharmacies, hospitals, healthcare institutions and supply partners through medicines distribution, medical and surgical supplies, warehouse and inventory management, and coordinated order and delivery operations.",
  },
  areas: {
    eyebrow: "Service areas",
    title: "Serving hospitals and pharmacies across Maharashtra",
    body: "From Pimpri-Chinchwad, MedihubX coordinates medicine and medical supply for buyers in ten focus markets across Western and North Maharashtra. Each market has a page with local information and answers to common questions.",
  },
  overview: {
    eyebrow: "What we do",
    title: "Connecting every link in the healthcare supply chain",
    body: "MedihubX sits between the organisations that make and distribute healthcare products and the organisations that use them. We coordinate sourcing, warehousing, orders and supply so each party deals with one organised partner.",
  },
  verticals: {
    eyebrow: "Core business",
    title: "Four connected areas of supply",
    body: "Each area is run by the same operations team and supported by the same technology.",
  },
  technology: {
    eyebrow: "Technology-enabled supply chain",
    title: "Operations supported by our own web-based application",
    body: "MedihubX uses a web-based application to organise orders, stock, warehouse activity and procurement. It is a tool for running our supply operations — not a separate software product.",
    note: "Functions are described as the application is intended to support them. Specific modules available to each customer are confirmed during onboarding.",
  },
  flow: {
    eyebrow: "How our supply chain works",
    title: "From supplier to pharmacy and hospital",
    body: "A simplified view of how products and information move through MedihubX's supply chain.",
    note: "An overview of the business model — not a claim that every order follows identical steps or timelines.",
  },
  why: {
    eyebrow: "Why work with us",
    title: "A distribution partner organised around healthcare buyers",
    items: [
      { title: "Integrated pharmaceutical supply", body: "Medicines, medical supplies and hospital consumables coordinated through one partner." },
      { title: "Organised inventory coordination", body: "Product-wise stock records and orders allocated against them." },
      { title: "Healthcare-focused distribution", body: "Processes shaped around pharmacies, hospitals and healthcare institutions." },
      { title: "Technology-enabled operations", body: "A web-based application supporting orders, stock and warehouse coordination." },
      { title: "Business-to-business relationships", body: "Long-term working relationships with buyers and suppliers, with terms confirmed in writing." },
      { title: "Responsive partner coordination", body: "A single team that keeps buyers and suppliers informed at each step." },
    ] satisfies CopyItem[],
  },
  partnership: {
    title: "Looking for a Reliable Pharmaceutical Supply Partner?",
    body: "Whether you supply pharmaceutical and healthcare products or need them for your pharmacy, hospital or institution, we would like to hear from you.",
  },
  /** Contact page "What happens next" list. */
  process: {
    steps: [
      { title: "Send an inquiry", body: "Tell us what you need, or what you can supply, using the inquiry form, email or phone." },
      { title: "MedihubX reviews the request", body: "We review the details and may ask about products, quantities, ordering patterns or documentation." },
      { title: "Supply and terms confirmed", body: "MedihubX confirms what can be supplied and the applicable terms directly with you before anything proceeds." },
    ] satisfies CopyItem[],
  },
} as const;

export const aboutCopy = {
  intro: {
    eyebrow: "About MedihubX",
    title: "A pharmaceutical distribution and healthcare supply-chain company in Pune.",
    body: "MedihubX is a Pune-based private limited company that connects pharmaceutical suppliers, distributors, warehouses, pharmacies, hospitals and healthcare institutions through coordinated, technology-enabled supply operations.",
  },
  overview: {
    title: "Who we are",
    paragraphs: [
      "MedihubX is the trading name of Medihubx Private Limited, a private company incorporated in India on 16 September 2026 and registered with the Registrar of Companies, Pune.",
      "We work in pharmaceutical distribution, medical and surgical supplies, hospital and pharmacy supply, and warehouse and inventory management. Our role is to make healthcare supply more organised for everyone involved — the suppliers who make and distribute products, and the pharmacies, hospitals and institutions that depend on them.",
      "There is no online checkout. Every requirement is handled by our team: we understand the request, confirm availability and terms in writing, and coordinate supply through to the customer.",
    ],
  },
  focus: [
    {
      title: "Pharmaceutical distribution focus",
      body: "Our core business is the organised supply of pharmaceutical medicines and healthcare products from suppliers to trade and institutional buyers.",
    },
    {
      title: "Healthcare supply-chain approach",
      body: "We look at supply as one connected chain — sourcing, warehousing, order processing and delivery coordination — rather than a series of separate transactions.",
    },
    {
      title: "Supporting pharmacies and hospitals",
      body: "We organise supply around how pharmacies, hospitals and institutions order, with clear request, confirmation and supply steps.",
    },
    {
      title: "Operational technology",
      body: "We use a web-based application to support orders, stock records, warehouse coordination and procurement — technology in service of dependable distribution.",
    },
  ] satisfies CopyItem[],
  /** Editable statements — confirm the final wording with the directors. */
  purpose: {
    mission: {
      title: "Our mission",
      body: "To connect pharmacies, hospitals, healthcare institutions and supply partners through dependable pharmaceutical distribution, organised inventory and technology-enabled supply operations.",
    },
    vision: {
      title: "Our vision",
      body: "To become a trusted pharmaceutical distribution and healthcare supply-chain partner, known for reliability, transparency and well-coordinated operations.",
    },
  },
  /** Company values — edit to match what the directors have agreed. */
  values: [
    { title: "Reliability", body: "We commit only to what we can supply, and confirm every commitment in writing." },
    { title: "Responsibility", body: "We respect the regulatory and quality obligations that come with handling healthcare products." },
    { title: "Transparency", body: "We keep buyers and suppliers informed about orders, stock and any changes." },
    { title: "Partnership", body: "We build long-term working relationships with pharmacies, hospitals and suppliers." },
  ] satisfies CopyItem[],
  philosophy: {
    title: "How we work",
    body: "Good supply relationships are built on clarity. We say what we can supply, confirm it in writing and stay accountable from the first request to the completed order.",
    points: [
      "Understand the requirement before confirming anything",
      "Be transparent about availability, terms and responsibilities",
      "Work within the licences and regulations that apply",
      "Keep accurate records of stock and orders",
    ],
  },
  technology: {
    title: "Our operational technology approach",
    body: "Technology is an enabler of our distribution business, not a separate service. Our web-based application helps the team record orders, maintain stock records, coordinate the warehouse and follow procurement requests, so that customers and suppliers work with accurate information.",
  },
  leadership: {
    title: "Leadership",
    body: "MedihubX is led by a board of four directors who share a commitment to responsible, transparent and well-run healthcare supply.",
  },
} as const;

export const solutionsCopy = {
  intro: {
    eyebrow: "Solutions",
    title: "Pharmaceutical distribution and healthcare supply-chain solutions",
    body: "Four connected areas of supply, delivered by one operations team and supported by MedihubX's web-based application.",
  },
  scopeNote:
    "Specific products, regions served, timelines and any regulatory responsibilities are agreed individually with each customer and confirmed in writing.",
} as const;

export const technologyCopy = {
  intro: {
    eyebrow: "Technology Platform",
    title: "Order, stock and warehouse technology for pharmaceutical distribution",
    body: "MedihubX uses a web-based application to coordinate orders, stock, warehouse activity, procurement and delivery between suppliers, the warehouse and healthcare customers.",
  },
  positioning: {
    title: "Technology in service of distribution",
    body: "The application is how MedihubX runs its supply operations. It is not sold as a separate software product or subscription. Customers and partners benefit from it through more organised ordering, accurate stock information and clearer coordination.",
    points: [
      "Used by the MedihubX operations team",
      "Supports customer and supplier coordination",
      "Access for customers is arranged during onboarding, where offered",
    ],
  },
  flow: {
    eyebrow: "Operational workflow",
    title: "How the application supports the supply chain",
    body: "A conceptual view of the stages MedihubX coordinates and how the application is intended to support each one.",
    note: "Conceptual overview. It does not imply that every order follows identical steps or that every function is available to every customer.",
  },
  modules: {
    eyebrow: "Modules",
    title: "Application modules",
    body: "The functions below describe what the application is intended to support. Each is labelled until MedihubX confirms it as implemented in the live system.",
  },
  mockup: {
    title: "An illustrative view",
    body: "The interface below is an original illustration created for this website to explain the kind of information the application organises. It is not a screenshot of the live application and contains no real data.",
  },
  cta: {
    title: "Discuss Your Supply Chain Requirements.",
    body: "Tell us how you order, stock and receive healthcare products today. MedihubX will explain how its operations and technology can support you.",
  },
} as const;

export const partnersCopy = {
  intro: {
    title: "Become a pharmaceutical supply partner",
    body: "MedihubX works with pharmaceutical manufacturers, distributors, medical supply manufacturers, wholesalers and logistics providers to supply pharmacies, hospitals and healthcare institutions. Start a partnership conversation here.",
  },
  audiences: [
    { title: "Pharmaceutical manufacturers", body: "Organisations that manufacture pharmaceutical products." },
    { title: "Medicine distributors", body: "Distributors and stockists of pharmaceutical products." },
    { title: "Medical supply manufacturers", body: "Producers of surgical, medical and hospital consumables and equipment." },
    { title: "Wholesale suppliers", body: "Wholesalers supplying healthcare products in trade quantities." },
    { title: "Healthcare product vendors", body: "Vendors of hospital, pharmacy and healthcare supplies." },
    { title: "Logistics & distribution partners", body: "Warehousing, transport and distribution service providers in healthcare." },
  ] satisfies CopyItem[],
  benefits: [
    { title: "An organised route to healthcare buyers", body: "Reach pharmacies, hospitals and institutions through one coordinating partner." },
    { title: "Clear product information", body: "Agreed products can be presented using information you supply and approve." },
    { title: "Structured ordering", body: "Purchase requirements and schedules shared through a defined process." },
    { title: "One point of coordination", body: "A single team for orders, documentation and supply questions." },
  ] satisfies CopyItem[],
  approach: {
    title: "Our collaboration approach",
    body: "Partnerships start with understanding your products, documentation and the regions you serve. Any collaboration is agreed and confirmed in writing before products are listed or supplied, and nothing on this website implies an existing partnership.",
  },
  process: [
    { title: "Submit a partner inquiry", body: "Tell us about your organisation, products and regions using the form below." },
    { title: "Initial review", body: "MedihubX reviews the information and contacts you to discuss fit and next steps." },
    { title: "Documentation", body: "We request the registrations, licences and product documentation relevant to your category." },
    { title: "Onboarding", body: "Terms are agreed in writing and products and ordering processes are set up." },
  ] satisfies CopyItem[],
  whatToInclude: [
    "Your organisation's name and the regions you operate in",
    "The product categories or services you offer",
    "Relevant registrations, licences or documentation you can provide on request",
    "The best contact person for follow-up",
  ],
} as const;

export const contactCopy = {
  intro: {
    title: "Contact MedihubX",
    body: "Ask about pharmaceutical supply, medical supplies, hospital or pharmacy procurement, warehouse and inventory support, or a supply partnership. MedihubX confirms availability, terms and next steps directly with you.",
  },
  disclaimer:
    "This form is for business inquiries only. MedihubX does not sell to consumers, does not accept prescriptions and does not provide medical advice.",
} as const;
