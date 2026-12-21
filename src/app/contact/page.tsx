import type { Metadata } from "next";
import { EditorialNote } from "@/components/EditorialNote";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHeader } from "@/components/PageHeader";
import { inquirySubmissionEnabled } from "@/config/env";
import { siteConfig } from "@/config/site";
import { contactCopy, homeCopy } from "@/content/pages";
import { isInquiryType } from "@/lib/inquiry";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact & request a quote",
  description: "Request a quote, ask about a product or start a supply partnership conversation with BX.",
  path: "/contact",
});

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const params = await searchParams;
  const type = first(params.type);
  const interest = first(params.interest)?.slice(0, 200);
  const { contact } = siteConfig;
  const hasContact = Boolean(contact.email || contact.phone || contact.address?.length || contact.businessHours);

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
            {hasContact ? (
              <dl className="contact-list">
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
                {contact.address?.length ? (
                  <div>
                    <dt>Address</dt>
                    <dd>
                      <address style={{ fontStyle: "normal" }}>
                        {contact.address.map((line) => (
                          <span key={line} style={{ display: "block" }}>
                            {line}
                          </span>
                        ))}
                      </address>
                    </dd>
                  </div>
                ) : null}
                {contact.businessHours && (
                  <div>
                    <dt>Hours</dt>
                    <dd>{contact.businessHours}</dd>
                  </div>
                )}
              </dl>
            ) : (
              <EditorialNote>Contact details not configured — add them in src/config/site.ts</EditorialNote>
            )}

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
            <InquiryForm
              submissionEnabled={inquirySubmissionEnabled}
              initialType={isInquiryType(type) ? type : undefined}
              initialInterest={interest}
              contactEmail={contact.email}
            />
          </div>
        </div>
      </section>
    </>
  );
}
