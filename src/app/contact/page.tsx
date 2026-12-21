import type { Metadata } from "next";
import { EditorialNote } from "@/components/EditorialNote";
import { InquiryForm } from "@/components/InquiryForm";
import { OfficeMap } from "@/components/OfficeMap";
import { PageHeader } from "@/components/PageHeader";
import { inquirySubmissionEnabled } from "@/config/env";
import { siteConfig } from "@/config/site";
import { contactCopy, homeCopy } from "@/content/pages";
import { isInquiryType } from "@/lib/inquiry";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact & request a quote",
  description:
    "Request a quote, ask about a product or start a supply partnership conversation with MedihubX. Office at Gera Imperium Gateway, Kasarwadi, Pune.",
  path: "/contact",
});

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const params = await searchParams;
  const type = first(params.type);
  const interest = first(params.interest)?.slice(0, 200);
  const { contact, address, legalName, company } = siteConfig;
  const hasChannels = Boolean(contact.email || contact.phone || contact.businessHours);

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={type === "quote" ? "Request a quote" : contactCopy.intro.title}
        lead={contactCopy.intro.body}
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="section section--tight">
        <div className="container split">
          <aside className="stack-lg" aria-label="Contact information">
            <dl className="contact-list">
              <div>
                <dt>Company</dt>
                <dd>
                  {legalName}
                  <span className="small muted" style={{ display: "block" }}>
                    CIN {company.cin}
                  </span>
                </dd>
              </div>
              {address && (
                <div>
                  <dt>Office</dt>
                  <dd>
                    <address className="address">
                      {address.lines.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </address>
                  </dd>
                </div>
              )}
              {contact.email && (
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </dd>
                </div>
              )}
              {contact.phone && (
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>{contact.phone}</a>
                  </dd>
                </div>
              )}
              {contact.businessHours && (
                <div>
                  <dt>Hours</dt>
                  <dd>{contact.businessHours}</dd>
                </div>
              )}
            </dl>
            {!hasChannels && <EditorialNote>Email and phone not configured — add them in src/config/site.ts</EditorialNote>}

            <div className="stack">
              <h2 style={{ fontSize: "var(--step-2)" }}>What happens next</h2>
              <ol className="divider-list" style={{ listStyle: "decimal inside" }}>
                {homeCopy.process.steps.map((s) => (
                  <li key={s.title}>
                    <strong>{s.title}.</strong> <span className="muted">{s.body}</span>
                  </li>
                ))}
              </ol>
            </div>
            <p className="small muted">{contactCopy.disclaimer}</p>
          </aside>

          <div className="form-panel">
            <h2 style={{ fontSize: "var(--step-2)", marginBottom: "1.25rem" }}>Send an inquiry</h2>
            <InquiryForm
              submissionEnabled={inquirySubmissionEnabled}
              initialType={isInquiryType(type) ? type : undefined}
              initialInterest={interest}
              contactEmail={contact.email}
            />
          </div>
        </div>
      </section>

      {address && (
        <section className="section section--alt" aria-labelledby="visit-title">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Visit us</p>
              <h2 id="visit-title">Our office</h2>
              <p className="lead">Located near Nashik Phata Metro Station in Kasarwadi, Pimpri-Chinchwad. Please get in touch before visiting.</p>
            </div>
            <OfficeMap address={address} title={`${siteConfig.name} office`} />
          </div>
        </section>
      )}
    </>
  );
}
