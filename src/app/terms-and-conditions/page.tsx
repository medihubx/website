import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { termsOfUse } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "Terms and conditions governing the use of the MedihubX website.",
  path: "/terms-and-conditions",
  noIndex: !termsOfUse.approved,
});

export default function TermsPage() {
  return <LegalPage doc={termsOfUse} />;
}
