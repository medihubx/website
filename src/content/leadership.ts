/**
 * ===========================================================================
 *  LEADERSHIP — DIRECTORS OF MEDIHUBX PRIVATE LIMITED
 * ===========================================================================
 *  Directors were supplied from the company's Ministry of Corporate Affairs
 *  records. Abhijeet Santosh Runwal is shown in place of Santosh Suganchand
 *  Runwal at the company's request — keep this list in line with the current
 *  MCA register of directors.
 *
 *  Designations and areas of expertise were supplied by the company.
 *  The order of this array is the order shown on the website.
 *
 *  The messages below are DRAFTS written for the website. Each director must
 *  read, edit and approve their own message before launch, then set
 *  `messageApproved: true`. Until then a "Draft — awaiting approval" label is
 *  shown while editorial notes are enabled.
 *
 *  Keep messages free of unverified claims (years of experience,
 *  qualifications, client names, licences, coverage or delivery promises).
 *
 *  Photos: portrait 4:5 WebP in /public/team/ (originals in /logo). Without a
 *  photo, initials are shown.
 */

import type { MediaImage } from "@/lib/types";

export interface Director {
  id: string;
  name: string;
  /** Short role shown on the cards. */
  role: string;
  /** Full designation shown on the message and the portfolio page. */
  designation: string;
  /** Areas of expertise, shown on one line on the portfolio page. */
  expertise: string;
  photo?: MediaImage;
  /** Short heading for the message. */
  messageTitle: string;
  /** Paragraphs of the director's message. */
  message: string[];
  messageApproved: boolean;
}

export const directors: Director[] = [
  {
    id: "prashant-satpute",
    name: "Prashant Madhav Satpute",
    role: "Director",
    designation: "Director – Technology & Digital Transformation",
    expertise: "Technology, IT Strategy & Digital Transformation",
    photo: { src: "/team/prashant-satpute.webp", alt: "Portrait of Prashant Madhav Satpute", width: 800, height: 1000 },
    messageTitle: "Technology that makes supply simpler",
    message: [
      "Healthcare supply involves many orders, stock movements and approvals. We use our own web-based application to keep these in one organised view, so requests move with fewer handoffs and less guesswork.",
      "My focus is on digital systems that are practical, secure and easy for our team and partners to use. The process comes first, and the technology supports it.",
    ],
    messageApproved: false,
  },
  // HIDDEN at the company's request (31 Dec 2026). To show again: uncomment this entry, move
  // logo/nilesh-auti.webp back to public/team/, and set .leaders__tabs to 5 columns in globals.css.
  // {
  //   id: "nilesh-auti",
  //   name: "Nilesh Sambhaji Auti",
  //   role: "Director",
  //   designation: "Director – Sales & Marketing",
  //   expertise: "Business Development, Sales & Market Strategy",
  //   photo: { src: "/team/nilesh-auti.webp", alt: "Portrait of Nilesh Sambhaji Auti", width: 800, height: 1000 },
  //   messageTitle: "Partnerships built on trust",
  //   message: [
  //     "Pharmaceutical supply runs on trust between suppliers and the pharmacies, hospitals and institutions that depend on them. Our sales and business development work starts with understanding what each customer needs.",
  //     "We aim to offer clear, reliable terms in every partnership, and to grow only as fast as we can keep our commitments.",
  //   ],
  //   messageApproved: false,
  // },
  {
    id: "abhijeet-runwal",
    name: "Abhijeet Santosh Runwal",
    role: "Director",
    designation: "Director – Supply Chain & Operations",
    expertise: "Supply Chain Management & Operational Strategy",
    photo: { src: "/team/abhijeet-runwal.webp", alt: "Portrait of Abhijeet Santosh Runwal", width: 800, height: 1000 },
    messageTitle: "The right product, in the right place",
    message: [
      "Supply chain performance depends on planning, stock control and dependable logistics. Our operations focus on matching availability with demand, so orders are confirmed clearly and dispatched on time.",
      "We manage warehousing and inventory with care, because every delay or shortage affects patients and the teams who serve them.",
    ],
    messageApproved: false,
  },
  {
    id: "abhijeet-kundanrao-jadhav",
    name: "Abhijeet Kundanrao Jadhav",
    role: "Director",
    designation: "Director – Technology & Engineering",
    expertise: "Technical Operations & Engineering Services",
    photo: { src: "/team/abhijeet-kundanrao-jadhav.webp", alt: "Portrait of Abhijeet Kundanrao Jadhav", width: 800, height: 1000 },
    messageTitle: "Reliable systems, every day",
    message: [
      "Our technology has to be dependable every day, not only on launch day. Our engineering work concentrates on stable systems, clear records and solutions that fit how healthcare supply actually operates.",
      "We work closely with the operations team, so technical improvements reflect real needs on the ground.",
    ],
    messageApproved: false,
  },
  {
    id: "kautuk-nilkar",
    name: "Kautuk Maruti Nilkar",
    role: "Director",
    designation: "Director – Operations",
    expertise: "Business Operations & Organizational Management",
    photo: { src: "/team/kautuk-nilkar.webp", alt: "Portrait of Kautuk Maruti Nilkar", width: 800, height: 1000 },
    messageTitle: "Clear processes, steady delivery",
    message: [
      "Good operations are built on clear processes, defined responsibilities and consistent follow-through. Our focus is making each step of an order simple to track and easy to improve.",
      "We review how work flows through the company regularly, so our teams can serve partners with confidence as MedihubX grows.",
    ],
    messageApproved: false,
  },
];

/** Initials for avatar fallbacks, e.g. "Kautuk Maruti Nilkar" -> "KN". */
export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}
