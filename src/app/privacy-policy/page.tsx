import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { privacyPolicy } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How MedihubX handles personal information submitted through this website.",
  path: "/privacy-policy",
  noIndex: !privacyPolicy.approved,
});

export default function PrivacyPage() {
  return <LegalPage doc={privacyPolicy} />;
}
