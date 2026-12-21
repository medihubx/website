import type { Metadata } from "next";
import Image from "next/image";
import { FaqSection } from "@/components/FaqSection";
import { Icon } from "@/components/Icon";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHeader } from "@/components/PageHeader";
import { inquirySubmissionEnabled } from "@/config/env";
import { siteConfig } from "@/config/site";
import { partnersCopy } from "@/content/pages";
import { getPartners } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Become a Pharmaceutical Supply Partner",
  description:
    "Pharmaceutical manufacturers, distributors and medical supply companies: start a supply partnership with MedihubX, a healthcare distributor in Pune, Maharashtra.",
  path: "/partners",
  image: { src: "/images/partners-handshake.webp", alt: "Two business partners shaking hands across a meeting table" },
});

export default async function PartnersPage() {
  const { intro, audiences, benefits, approach, process, whatToInclude } = partnersCopy;
  const { data: partners } = await getPartners();

  return (
    <>
      <PageHeader
        eyebrow="Supply partners"
        title={intro.title}
        lead={intro.body}
        breadcrumbs={[{ label: "Supply Partners" }]}
        image={{ src: "/images/partners-handshake.webp", position: "center 35%" }}
        actions={
          <a href="#partner-inquiry" className="btn btn--primary">
            Start a partner inquiry
          </a>
        }
      />

      <section className="section" aria-labelledby="who-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Partnership overview</p>
            <h2 id="who-title">Who we&apos;d like to hear from</h2>
            <p className="lead">
              MedihubX is building relationships with organisations across the pharmaceutical and healthcare supply chain. Listing an
              organisation type here does not imply any existing partnership.
            </p>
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

      <section className="section section--alt section--pattern" aria-labelledby="opportunities-title">
        <div className="container split split--media">
          <div className="media-photo">
            <Image
              src="/images/partners-manufacturing.webp"
              alt="Industrial machinery in a modern manufacturing facility"
              fill
              sizes="(min-width: 900px) 50vw, 100vw"
            />
          </div>
          <div className="stack-lg">
            <div className="stack">
              <p className="eyebrow">Partner benefits</p>
              <h2 id="opportunities-title">What working with MedihubX offers</h2>
              <p className="muted">Described without guarantees: the scope of any collaboration is agreed individually.</p>
            </div>
            <ul className="value-list">
              {benefits.map((o) => (
                <li key={o.title}>
                  <span className="icon-badge icon-badge--sm" aria-hidden="true">
                    <Icon name="handshake" size={18} />
                  </span>
                  <div>
                    <h3>{o.title}</h3>
                    <p className="muted">{o.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="process-title">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow">Supplier onboarding</p>
            <h2 id="process-title">{approach.title}</h2>
            <p className="lead">{approach.body}</p>
          </div>
          <ol className="timeline timeline--4">
            {process.map((s, i) => (
              <li key={s.title}>
                <span className="timeline__num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p className="muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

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
              interestLabel="Products or services you offer"
              submitLabel="Send partner inquiry"
            />
          </div>
        </div>
      </section>
      <FaqSection group="partners" />
    </>
  );
}
