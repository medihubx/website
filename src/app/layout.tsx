import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { inquirySubmissionEnabled, serverEnv } from "@/config/env";
import { siteUrl } from "@/config/public-env";
import { siteConfig } from "@/config/site";
import { Analytics } from "@/components/Analytics";
import { BackToTop } from "@/components/BackToTop";
import { FloatingActions } from "@/components/FloatingActions";
import { LeadDialog } from "@/components/LeadDialog";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteConfig.name} — ${siteConfig.tagline}`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  // No site-wide canonical: each page sets its own (a site-wide one would point the 404 page at "/").
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  // Pre-launch safety: no indexing until ALLOW_INDEXING=true.
  robots: serverEnv.allowIndexing
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
  ...(serverEnv.googleSiteVerification || serverEnv.bingSiteVerification
    ? {
        verification: {
          ...(serverEnv.googleSiteVerification ? { google: serverEnv.googleSiteVerification } : {}),
          ...(serverEnv.bingSiteVerification ? { other: { "msvalidate.01": serverEnv.bingSiteVerification } } : {}),
        },
      }
    : {}),
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0b2341",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={jakarta.variable}>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} style={{ outline: "none" }}>
          {children}
        </main>
        <SiteFooter />
        <BackToTop />
        <FloatingActions />
        <LeadDialog submissionEnabled={inquirySubmissionEnabled} />
        <Analytics />
      </body>
    </html>
  );
}
