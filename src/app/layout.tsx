import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { serverEnv } from "@/config/env";
import { siteUrl } from "@/config/public-env";
import { phoneNumbers, siteConfig } from "@/config/site";
import { BackToTop } from "@/components/BackToTop";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteConfig.name} — ${siteConfig.tagline}`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: "/",
    locale: "en",
  },
  twitter: { card: "summary_large_image" },
  // Pre-launch safety: no indexing until ALLOW_INDEXING=true.
  robots: serverEnv.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0b2341",
  width: "device-width",
  initialScale: 1,
};

const { address, company } = siteConfig;
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: siteUrl,
  logo: `${siteUrl}/brand/logo-mark-512.png`,
  description: siteConfig.description,
  foundingDate: company.incorporationDate,
  identifier: { "@type": "PropertyValue", propertyID: "CIN", value: company.cin },
  ...(address
    ? {
        address: {
          "@type": "PostalAddress",
          streetAddress: address.lines.slice(0, 2).join(", "),
          addressLocality: address.locality,
          addressRegion: address.region,
          postalCode: address.postalCode,
          addressCountry: address.countryCode,
        },
      }
    : {}),
  ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
  ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
  ...(phoneNumbers().length
    ? {
        contactPoint: phoneNumbers().map((telephone) => ({
          "@type": "ContactPoint",
          telephone,
          contactType: "customer service",
          areaServed: "IN",
        })),
      }
    : {}),
  ...(siteConfig.social.length ? { sameAs: siteConfig.social.map((s) => s.href) } : {}),
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteUrl,
  publisher: { "@type": "Organization", name: siteConfig.legalName },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationJsonLd, websiteJsonLd]).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
