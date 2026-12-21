/**
 * Frequently asked questions shown on the main pages (visible on the page and in FAQPage structured data).
 *
 * Questions come from real searches (Google autocomplete, India; see SEO/KEYWORD-RESEARCH.md).
 * Rules for editing:
 * - Each page answers different questions: do not repeat a question on two pages.
 * - Start every answer with a direct one- or two-sentence answer, then add context.
 * - General industry explanations are kept separate from statements about MedihubX.
 * - No medical advice, no promises of delivery times, coverage, stock or licences that are not confirmed.
 */

export interface Faq {
  question: string;
  /** Plain text. Paragraphs are separated by a blank line. */
  answer: string;
  /** Optional official source for a regulatory or factual statement. */
  source?: { label: string; href: string };
}

export interface FaqGroup {
  title: string;
  intro?: string;
  items: Faq[];
}

const CDSCO_GUIDANCE = {
  label: "CDSCO – Acts, rules and guidance documents",
  href: "https://cdsco.gov.in/opencms/opencms/en/Acts-and-rules/Guidance-documents",
};

export const faqs = {
  home: {
    title: "Questions about MedihubX",
    intro: "Short answers about who we are and how to work with us.",
    items: [
      {
        question: "What does a pharmaceutical distribution company do?",
        answer:
          "A pharmaceutical distribution company moves medicines and related healthcare products from manufacturers and their authorised distributors to the businesses that use or dispense them, such as pharmacies, hospitals and healthcare institutions.\n\nIn practice that means sourcing products, holding and organising stock, processing orders, keeping the required records, and coordinating supply to each buyer. MedihubX does this as a business-to-business partner; it does not sell medicines to patients.",
      },
      {
        question: "Where is MedihubX based?",
        answer:
          "MedihubX (Medihubx Private Limited) has its office at Gera Imperium Gateway, Kasarwadi, near Nashik Phata metro station, Pimpri-Chinchwad, Pune, Maharashtra 411034. The company is registered with the Registrar of Companies, Pune (CIN U86100PN2026PTC260375).",
      },
      {
        question: "Which areas does MedihubX serve?",
        answer:
          "MedihubX's focus markets are in Maharashtra: Pune and Pimpri-Chinchwad, Ahilyanagar (Ahmednagar), Nashik, Dhule, Nandurbar, Jalgaon, Satara, Sangli and Kolhapur. Supply is coordinated from the Pimpri-Chinchwad office and confirmed for each inquiry; MedihubX has no branches or warehouses in other cities.",
      },
      {
        question: "Who can work with MedihubX?",
        answer:
          "Businesses in the healthcare supply chain: retail and hospital pharmacies, hospitals, clinics and other healthcare institutions on the buying side, and pharmaceutical manufacturers, distributors and medical supply companies on the supply side. MedihubX does not serve individual patients.",
      },
      {
        question: "Does MedihubX sell medicines online to patients?",
        answer:
          "No. MedihubX is not an online pharmacy and does not take patient orders or prescriptions. The website is for business inquiries; product availability, terms and documentation are confirmed directly with each business customer.",
      },
      {
        question: "How do I request a quote for bulk medicines or medical supplies?",
        answer:
          "Send an inquiry through the contact form with the products or categories you need, approximate quantities and how often you order, or call or email the team. MedihubX reviews the request and confirms what can be supplied and on what terms before anything proceeds.",
      },
    ],
  },

  "pharmaceutical-distribution": {
    title: "Pharmaceutical distribution: common questions",
    items: [
      {
        question: "What is pharmaceutical distribution?",
        answer:
          "Pharmaceutical distribution is the part of the supply chain that moves medicines from manufacturers to the places where they are dispensed or used. It covers procurement from manufacturers or their distributors, storage, order processing, documentation and dispatch to pharmacies, hospitals and other licensed buyers.",
      },
      {
        question: "How does wholesale medicine distribution work in India?",
        answer:
          "Medicines usually move from the manufacturer to carrying and forwarding (C&F) agents, then to stockists or distributors and wholesalers, and from there to retail pharmacies, hospitals and institutions. The exact route depends on the manufacturer and the product.\n\nWholesale sale of drugs in India is regulated under the Drugs and Cosmetics Act, 1940 and the Drugs and Cosmetics Rules, 1945, and requires a wholesale drug licence issued by the state licensing authority.",
        source: CDSCO_GUIDANCE,
      },
      {
        question: "What is the difference between a distributor, a stockist and a C&F agent?",
        answer:
          "A C&F (carrying and forwarding) agent stores and forwards stock on behalf of a manufacturer in a region. A stockist or distributor buys from the manufacturer or C&F agent and supplies wholesalers, pharmacies and institutions. A super stockist is a larger stockist that supplies other stockists in an area. Terms vary between companies, so roles are always defined in each agreement.",
      },
      {
        question: "Who can request pharmaceutical supply from MedihubX?",
        answer:
          "Businesses that are entitled to buy medicines, such as retail and hospital pharmacies, hospitals, clinics and other healthcare institutions, and other distributors. MedihubX confirms the buyer's details and documents before supply, and regulated products are supplied only within the licences MedihubX holds.",
      },
      {
        question: "How can a pharmacy connect with a medicine distributor?",
        answer:
          "Share the products you stock, your usual quantities and how often you reorder. A distributor will typically ask for your drug licence details and business documents. With MedihubX you can start with the inquiry form or a phone call, and the team will confirm what can be supplied.",
      },
    ],
  },

  "medical-supplies": {
    title: "Medical and surgical supplies: common questions",
    items: [
      {
        question: "What are medical consumables?",
        answer:
          "Medical consumables are single-use or short-life items used in patient care and clinical work, such as gloves, syringes, dressings, bandages, cannulas, masks and sample containers. They are used up or disposed of after use, unlike equipment.",
      },
      {
        question: "What are surgical consumables?",
        answer:
          "Surgical consumables are the disposable items used in operating theatres and procedures, such as surgical gloves, drapes, gowns, sutures, blades, swabs and sterilisation pouches. Hospitals usually buy them in regular, planned quantities.",
      },
      {
        question: "How can hospitals source medical consumables in bulk?",
        answer:
          "Most hospitals consolidate their consumables list, agree specifications and expected monthly quantities, and buy through a small number of distributors so that supply is predictable. Sharing that list with MedihubX lets the team confirm which items can be supplied and how orders will be coordinated.",
      },
      {
        question: "What is the difference between pharmaceutical and medical supply distribution?",
        answer:
          "Pharmaceutical distribution handles medicines, which are regulated drugs with specific licensing, storage and record-keeping requirements. Medical supply distribution handles consumables, surgical products and equipment; some of these are regulated as medical devices with their own rules. Many buyers prefer one partner to coordinate both.",
      },
      {
        question: "Do surgical and medical items need a licence to sell?",
        answer:
          "It depends on the item. In India many medical devices are regulated under the Medical Devices Rules, 2017, and some products need specific registrations or licences for sale, while others do not. The requirement is checked product by product against current CDSCO guidance.",
        source: CDSCO_GUIDANCE,
      },
    ],
  },

  "hospitals-pharmacies": {
    title: "Hospital and pharmacy supply: common questions",
    items: [
      {
        question: "What is hospital procurement?",
        answer:
          "Hospital procurement is the process a hospital uses to buy the medicines, consumables and equipment it needs: identifying requirements, choosing suppliers, agreeing terms, placing orders, receiving and checking goods, and paying. It is usually managed by a purchase department with the hospital pharmacy.",
      },
      {
        question: "Where do hospitals buy their medicines and medical supplies?",
        answer:
          "Hospitals typically buy from authorised pharmaceutical distributors and stockists, medical supply distributors, and in some cases directly from manufacturers or through tenders and rate contracts. Many use a small group of distributors who can cover most of their list.",
      },
      {
        question: "How do pharmacies manage medicine procurement?",
        answer:
          "Pharmacies track what sells, set reorder levels for each product, and place regular orders with one or more distributors. Keeping product-wise stock records and checking expiry dates on arrival helps avoid both shortages and expired stock.",
      },
      {
        question: "How can a hospital submit a bulk supply requirement to MedihubX?",
        answer:
          "Send the product list with specifications, expected quantities and delivery location through the inquiry form, or email it to the team. MedihubX reviews the list, may ask follow-up questions, and confirms in writing which items can be supplied and on what terms.",
      },
      {
        question: "How should a hospital pharmacy manage its inventory?",
        answer:
          "Most hospital pharmacies keep product-wise stock records, set minimum and reorder levels, issue the earliest-expiring stock first, and review slow-moving and near-expiry items regularly. A supply partner that confirms availability before dispatch makes planning easier.",
      },
    ],
  },

  "warehouse-inventory": {
    title: "Pharmaceutical warehouse and inventory: common questions",
    items: [
      {
        question: "What is pharmaceutical warehouse management?",
        answer:
          "Pharmaceutical warehouse management is the organised receiving, storage, picking and dispatch of medicines and healthcare products, with accurate records for every product. It aims to keep products in the right conditions, find them quickly, and know exactly what is in stock.",
      },
      {
        question: "Why is inventory management important in medicine distribution?",
        answer:
          "Accurate inventory lets a distributor confirm what can actually be supplied, allocate stock to orders correctly, and plan replenishment before items run out. It also reduces losses from expiry and makes product recalls and audits easier to handle.",
      },
      {
        question: "What are FIFO and FEFO in pharmacy and pharmaceutical warehousing?",
        answer:
          "FIFO (first in, first out) issues the oldest received stock first. FEFO (first expiry, first out) issues the stock with the earliest expiry date first, even if it arrived later. FEFO is the usual practice for medicines because expiry matters more than arrival date.",
      },
      {
        question: "What is Good Distribution Practice (GDP) for pharmaceuticals?",
        answer:
          "Good Distribution Practice is a set of guidelines for storing, transporting and documenting medicines so that their quality is maintained throughout distribution. In India, CDSCO has published draft Good Distribution Practices guidelines for pharmaceutical products.",
        source: CDSCO_GUIDANCE,
      },
      {
        question: "How does warehouse stock coordination work at MedihubX?",
        answer:
          "Stock is recorded product by product, orders are allocated against recorded stock, and stock movements are coordinated with the warehouse team so that buyers receive a confirmed position before dispatch. Additional capabilities shown on this page as \"proposed\" are not yet confirmed.",
      },
    ],
  },

  technology: {
    title: "Supply-chain technology: common questions",
    items: [
      {
        question: "How does a web application support pharmaceutical distribution?",
        answer:
          "A shared web application keeps orders, product records and stock positions in one place, so buyers, the warehouse and the distribution team work from the same information instead of separate spreadsheets, calls and messages.",
      },
      {
        question: "What is pharmacy order management?",
        answer:
          "Pharmacy order management is the process of creating, tracking and fulfilling orders for medicines and supplies: from the pharmacy's request, through confirmation of availability, to dispatch and delivery. Software helps by recording each step and its status.",
      },
      {
        question: "How does order management improve supply-chain coordination?",
        answer:
          "When every order has a single record with its status, the team can allocate stock correctly, spot delays early, and answer buyer questions quickly. It also gives a reliable history for planning future supply.",
      },
      {
        question: "Can customers buy or subscribe to the MedihubX application?",
        answer:
          "No. The application is MedihubX's own operational tool for running its distribution business; it is not sold or offered as a subscription product.",
      },
    ],
  },

  partners: {
    title: "Supply partnerships: common questions",
    items: [
      {
        question: "How can pharmaceutical manufacturers connect with distributors in Maharashtra?",
        answer:
          "Manufacturers usually approach distributors with their product list, the regions and customer types they want to reach, and their commercial terms. Through the partner inquiry form on this page, you can share those details with MedihubX in Pune.",
      },
      {
        question: "How can a medical supply company become a MedihubX supply partner?",
        answer:
          "Send the partner inquiry form with your company details, product categories and any documentation you can share. MedihubX reviews each inquiry and contacts suitable partners to discuss next steps. Partnerships are confirmed only through a written agreement.",
      },
      {
        question: "What information should a supplier share in a first inquiry?",
        answer:
          "Company name and type, product categories and examples, regions you supply, relevant licences or registrations, and the name of a contact person. Do not send confidential pricing or documents until both sides agree to proceed.",
      },
      {
        question: "Does submitting a partner inquiry create a partnership?",
        answer:
          "No. An inquiry starts a conversation. MedihubX does not list or describe any company as a partner unless a partnership has been agreed and confirmed.",
      },
    ],
  },
  serviceAreas: {
    title: "Maharashtra service areas: common questions",
    items: [
      {
        question: "Which parts of Maharashtra does MedihubX work with?",
        answer:
          "MedihubX's focus markets are Pune and Pimpri-Chinchwad, Ahilyanagar (Ahmednagar), Nashik, Dhule, Jalgaon, Nandurbar, Satara, Sangli and Kolhapur. Supply to any specific location is confirmed for each inquiry.",
      },
      {
        question: "Does MedihubX have offices or warehouses outside Pune?",
        answer:
          "No. MedihubX's office is in Kasarwadi, Pimpri-Chinchwad, Pune. Supply to other cities is coordinated from there, with delivery arrangements agreed for each order.",
      },
      {
        question: "Who issues drug licences to pharmacies and distributors in Maharashtra?",
        answer:
          "In Maharashtra, licences for the sale and distribution of drugs under the Drugs and Cosmetics Act, 1940 are issued by the state's Food and Drugs Administration (FDA), Maharashtra, through its divisional and district offices.",
        source: { label: "Food and Drugs Administration, Maharashtra", href: "https://fda.maharashtra.gov.in/" },
      },
      {
        question: "Can buyers outside these ten markets contact MedihubX?",
        answer:
          "Yes. Send an inquiry with your location and requirements. MedihubX will tell you honestly whether it can support supply to your area before anything proceeds.",
      },
      {
        question: "What should a hospital or pharmacy in another city include in an inquiry?",
        answer:
          "The products or categories needed, approximate quantities, how often you order, your delivery address, and your drug licence details if you are buying regulated medicines.",
      },
    ],
  },
} satisfies Record<string, FaqGroup>;

export type FaqKey = keyof typeof faqs;
