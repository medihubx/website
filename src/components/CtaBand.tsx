import Image from "next/image";
import Link from "next/link";
import { phoneNumbers, siteConfig, telHref } from "@/config/site";
import { homeCopy } from "@/content/pages";
import { Icon } from "./Icon";

interface CtaAction {
  href: string;
  label: string;
}

export function CtaBand({
  title = homeCopy.partnership.title,
  body = homeCopy.partnership.body,
  primary = { href: "/partners#partner-inquiry", label: "Become a Partner" },
  secondary = { href: "/contact?type=general", label: "Request a Business Inquiry" },
  image,
}: {
  title?: string;
  body?: string;
  primary?: CtaAction;
  secondary?: CtaAction;
  /** Decorative background photo under /public/images. */
  /** Background photo. Pass a photo not used elsewhere on the site. */
  image: string;
}) {
  const { contact } = siteConfig;
  return (
    <section className="section section--dark cta-section" aria-labelledby="cta-title">
      {/* Decorative background photo (stock image, see SEO/IMAGE-ASSETS.md). */}
      <Image src={image} alt="" fill sizes="100vw" className="cta-section__bg" />
      <div className="cta-section__overlay" aria-hidden="true" />
      <div className="container cta-band">
        <div className="stack">
          <h2 id="cta-title">{title}</h2>
          <p>{body}</p>
          {(contact.phone || contact.email) && (
            <p className="cta-contact">
              {phoneNumbers(contact).map((p) => (
                <a key={p} href={telHref(p)}>
                  <Icon name="phone" /> {p}
                </a>
              ))}
              {contact.email && (
                <a href={`mailto:${contact.email}`}>
                  <Icon name="mail" /> {contact.email}
                </a>
              )}
            </p>
          )}
        </div>
        <div className="btn-row">
          <Link href={primary.href} className="btn btn--primary">
            {primary.label} <Icon name="arrow" className="arrow" />
          </Link>
          <Link href={secondary.href} className="btn btn--on-dark">
            {secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
