/**
 * ===========================================================================
 *  LEADERSHIP — DIRECTORS OF MEDIHUBX PRIVATE LIMITED
 * ===========================================================================
 *  Directors were supplied from the company's Ministry of Corporate Affairs
 *  records. Abhijeet Santosh Runwal is shown in place of Santosh Suganchand
 *  Runwal at the company's request — keep this list in line with the current
 *  MCA register of directors.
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
  /** Designation as approved by the company. "Director" unless confirmed otherwise. */
  role: string;
  photo?: MediaImage;
  /** Short heading for the message. */
  messageTitle: string;
  /** Paragraphs of the director's message. */
  message: string[];
  messageApproved: boolean;
}

export const directors: Director[] = [
  {
    id: "kautuk-nilkar",
    name: "Kautuk Maruti Nilkar",
    role: "Director",
    photo: { src: "/team/kautuk-nilkar.webp", alt: "Portrait of Kautuk Maruti Nilkar", width: 400, height: 500 },
    messageTitle: "Building a dependable bridge in healthcare supply",
    message: [
      "Every clinic, hospital and pharmacy depends on the right products arriving when they are needed. Behind that simple expectation sits a complex chain of manufacturers, distributors and logistics partners. We founded MedihubX to make that chain easier to work with.",
      "Our aim is straightforward: to be a partner that healthcare buyers and suppliers can rely on — one that listens carefully, communicates clearly and follows through on what it commits to.",
    ],
    messageApproved: false,
  },
  {
    id: "prashant-satpute",
    name: "Prashant Madhav Satpute",
    role: "Director",
    photo: { src: "/team/prashant-satpute.webp", alt: "Portrait of Prashant Madhav Satpute", width: 800, height: 1000 },
    messageTitle: "Clarity at every step",
    message: [
      "In healthcare supply, small misunderstandings can have real consequences. That is why we place so much emphasis on process: understanding each requirement precisely, confirming details in writing and keeping everyone informed.",
      "We want every inquiry that reaches MedihubX to be handled with the same care and transparency — from the first conversation to the final handover.",
    ],
    messageApproved: false,
  },
  {
    id: "nilesh-auti",
    name: "Nilesh Sambhaji Auti",
    role: "Director",
    photo: { src: "/team/nilesh-auti.webp", alt: "Portrait of Nilesh Sambhaji Auti", width: 800, height: 1000 },
    messageTitle: "Partnerships built for the long term",
    message: [
      "Manufacturers and distributors are at the heart of what we do. We believe the strongest supply relationships are built on mutual respect, fair dealing and open communication.",
      "We look forward to working with supply partners who share our commitment to quality and responsibility, and to growing together as we serve healthcare providers.",
    ],
    messageApproved: false,
  },
  {
    id: "abhijeet-runwal",
    name: "Abhijeet Santosh Runwal",
    role: "Director",
    photo: { src: "/team/abhijeet-runwal.webp", alt: "Portrait of Abhijeet Santosh Runwal", width: 800, height: 1000 },
    messageTitle: "Responsibility and good governance",
    message: [
      "Working with medical products carries a responsibility to patients, to healthcare professionals and to the partners who trust us. We take that responsibility seriously.",
      "MedihubX is committed to sound governance, ethical conduct and operating in line with the regulations that apply to our work. These principles guide our decisions as the company grows.",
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
