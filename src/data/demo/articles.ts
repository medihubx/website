import type { Article } from "@/lib/types";

/**
 * ===========================================================================
 *  DEMO ARTICLES — PLACEHOLDER EDITORIAL CONTENT
 * ===========================================================================
 *  These are layout placeholders, not MedihubX announcements or news. They carry no
 *  publication date on purpose. They are labelled "Placeholder article" in
 *  the UI while CONTENT_SOURCE=demo.
 */
export const demoArticles: Article[] = [
  {
    id: "demo-article-001",
    slug: "placeholder-how-a-product-inquiry-works",
    title: "Placeholder: how a product inquiry with MedihubX works",
    excerpt:
      "A placeholder article demonstrating the article layout. Replace it with an approved explanation of MedihubX's inquiry process.",
    body: `This is placeholder text used to demonstrate the article layout in the MedihubX Media hub. It is not a published statement from MedihubX.

A real version of this article could explain, in MedihubX's own words, what information buyers should include in an inquiry, how MedihubX reviews it, and how availability and terms are confirmed.

Replace this article by connecting a content source (see the README) or remove it entirely before launch.`,
    category: "guides",
  },
  {
    id: "demo-article-002",
    slug: "placeholder-working-with-supply-partners",
    title: "Placeholder: working with manufacturers and distributors",
    excerpt: "Placeholder copy showing how a supply-chain article will appear. Not a MedihubX announcement.",
    body: `This is placeholder text. It demonstrates how a longer article about supply-chain partnership would be presented.

Any statements about partners, partnership terms or capabilities must be verified by MedihubX before publication.`,
    category: "supply-chain",
  },
  {
    id: "demo-article-003",
    slug: "placeholder-company-update",
    title: "Placeholder: company update",
    excerpt: "Placeholder for a future company update. No announcement has been made.",
    body: `This placeholder reserves a slot for a genuine company update approved by MedihubX.

Do not publish news, milestones or partnership announcements until they are confirmed and approved.`,
    category: "company",
  },
];
