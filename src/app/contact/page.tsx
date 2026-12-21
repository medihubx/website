import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { UrlInquiryForm } from "@/components/UrlInquiryForm";
import { OfficeMap } from "@/components/OfficeMap";
import { ServiceAreaStrip } from "@/components/ServiceAreaStrip";
import { PageHeader } from "@/components/PageHeader";
import { inquirySubmissionEnabled } from "@/config/env";
import { mapLinks, phoneNumbers, siteConfig, telHref, whatsappHref } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { contactCopy, homeCopy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us – Bulk Medicine & Supply Inquiries",
  description:
    "Contact MedihubX in Kasarwadi, Pune for bulk medicine, medical supply and hospital procurement inquiries or supply partnerships. Call +91 70406 36354.",
  path: "/contact",
  image: { src: "/images/contact-support-team-india.webp", alt: "Support team members wearing headsets, smiling at their desks" },
});

export default function ContactPage() {
  const { contact, address, legalName, company } = siteConfig;

  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Let’s talk about your supply requirements"
        lead={contactCopy.intro.body}
        breadcrumbs={[{ label: "Contact Us" }]}
        image={{ src: "/images/contact-support-team-india.webp", position: "center 40%" }}
      />

      {/* Primary contact channels */}
      <section className="contact-cards-wrap" aria-label="Contact details">
        <div className="container">
          <ul className="contact-cards">
            {contact.phone && (
              <li className="contact-card">
                <span className="contact-card__icon" aria-hidden="true">
                  <Icon name="phone" size={22} />
                </span>
                <h2>Call us</h2>
                {phoneNumbers(contact).map((p) => (
                  <a key={p} className="contact-card__value" href={telHref(p)}>
                    {p}
                  </a>
                ))}
                {contact.businessHours && <p className="small muted">{contact.businessHours}</p>}
                {contact.whatsapp && (
                  <a className="contact-card__wa" href={whatsappHref(contact.whatsapp)} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon size={18} /> Chat on WhatsApp
                  </a>
                )}
              </li>
            )}
            {contact.email && (
              <li className="contact-card">
                <span className="contact-card__icon" aria-hidden="true">
                  <Icon name="mail" size={22} />
                </span>
                <h2>Email us</h2>
                <a className="contact-card__value" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
                <p className="small muted">For consultations, product and service questions, and partnerships.</p>
              </li>
            )}
            {address && (
              <li className="contact-card">
                <span className="contact-card__icon" aria-hidden="true">
                  <Icon name="pin" size={22} />
                </span>
                <h2>Visit us</h2>
                <address className="address contact-card__address">
                  {address.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
                <a href={mapLinks(address).directions} target="_blank" rel="noopener noreferrer" className="small">
                  Get directions<span className="visually-hidden"> (opens Google Maps in a new tab)</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="inquiry-title">
        <div className="container split">
          <aside className="stack-lg" aria-label="About your inquiry">
            <div className="stack">
              <p className="eyebrow">Send an inquiry</p>
              <h2 id="inquiry-title" style={{ fontSize: "var(--step-3)" }}>
                Tell us what you need
              </h2>
              <p className="muted">
                Use the form for pharmaceutical supply, medical supplies, hospital and pharmacy procurement, warehouse and inventory, or supply partnership inquiries. You can also call or email us directly.
              </p>
            </div>

            <div className="stack">
              <h3 style={{ fontSize: "var(--step-1)" }}>What happens next</h3>
              <ol className="divider-list" style={{ listStyle: "decimal inside" }}>
                {homeCopy.process.steps.map((s) => (
                  <li key={s.title}>
                    <strong>{s.title}.</strong> <span className="muted">{s.body}</span>
                  </li>
                ))}
              </ol>
            </div>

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
            </dl>
            <p className="small muted">{contactCopy.disclaimer}</p>
          </aside>

          <div className="form-panel">
            <UrlInquiryForm
              submissionEnabled={inquirySubmissionEnabled}
              contactEmail={contact.email}
            />
          </div>
        </div>
      </section>

      {address && (
        <section className="section section--alt section--pattern" aria-labelledby="visit-title">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Visit us</p>
              <h2 id="visit-title">Our office in Pune</h2>
              <p className="lead">Near Nashik Phata Metro Station, Kasarwadi, Pimpri-Chinchwad. Please call ahead before visiting.</p>
            </div>
            <OfficeMap address={address} title={`${siteConfig.name} office`} />
          </div>
        </section>
      )}
      <ServiceAreaStrip topic="Supply inquiries" />
    </>
  );
}
