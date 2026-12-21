import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHeader } from "@/components/PageHeader";
import { inquirySubmissionEnabled } from "@/config/env";
import { siteConfig } from "@/config/site";
import { partnersCopy } from "@/content/pages";
import { getPartners } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Become a supply partner",
  description: "Manufacturers, distributors and other supply-chain organisations: start a partnership conversation with MedihubX.",
  path: "/partners",
});

export default async function PartnersPage() {
  const { intro, audiences, whatToInclude } = partnersCopy;
  const { data: partners } = await getPartners();

  return (
    <>
      <PageHeader
        eyebrow="Supply partners"
        title={intro.title}
        lead={intro.body}
        breadcrumbs={[{ label: "Supply partners" }]}
        actions={
          <a href="#partner-inquiry" className="btn btn--primary">
            Start a partner inquiry
          </a>
        }
      />

      <section className="section" aria-labelledby="who-title">
        <div className="container">
          <div className="section-head">
            <h2 id="who-title">Who we&apos;d like to hear from</h2>
          </div>
          <ul className="grid grid--3" style={{ listStyle: "none" }}>
            {audiences.map((a) => (
              <li key={a.title} className="card card--flat">
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {partners.length > 0 && (
        <section className="section section--alt" aria-labelledby="current-partners-title">
          <div className="container">
            <div className="section-head">
              <h2 id="current-partners-title">Organisations MedihubX works with</h2>
            </div>
            <ul className="grid grid--3" style={{ listStyle: "none" }}>
              {partners.map((p) => (
                <li key={p.id} className="card">
                  {p.logo && (
                    <div style={{ position: "relative", height: "3rem" }}>
                      <Image src={p.logo.src} alt={p.logo.alt || `${p.name} logo`} fill style={{ objectFit: "contain", objectPosition: "left" }} sizes="200px" />
                    </div>
                  )}
                  <h3>{p.name}</h3>
                  <p className="small">{p.description}</p>
                  {p.website && (
                    <a href={p.website} target="_blank" rel="noopener noreferrer" className="small">
                      Visit website<span className="visually-hidden"> of {p.name} (opens in a new tab)</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="partner-inquiry" className="section section--alt" aria-labelledby="partner-form-title">
        <div className="container split">
          <div className="stack">
            <p className="eyebrow">Partner inquiry</p>
            <h2 id="partner-form-title">Tell us about your organisation</h2>
            <p className="lead">Helpful details to include:</p>
            <ul className="check-list">
              {whatToInclude.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="form-panel">
            <InquiryForm
              submissionEnabled={inquirySubmissionEnabled}
              initialType="partnership"
              contactEmail={siteConfig.contact.email}
              interestLabel="Product categories you supply"
              submitLabel="Send partner inquiry"
            />
          </div>
        </div>
      </section>
    </>
  );
}
