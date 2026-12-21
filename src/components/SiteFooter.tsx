import Link from "next/link";
import { ConsentSettingsLink } from "@/components/Analytics";
import { gaMeasurementId } from "@/config/public-env";
import { locationHref, serviceLocations } from "@/content/locations";
import { footerNavigation, mapLinks, phoneNumbers, primaryCta, secondaryCta, siteConfig, telHref, whatsappHref } from "@/config/site";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

/**
 * Site footer: brand column with actions, two balanced link columns
 * (Solutions, Company) and a contact column; then a legal bar.
 * Mobile: brand → links side by side → contact → legal, all left-aligned.
 */
export function SiteFooter() {
  const { contact, social, legalName, company, address } = siteConfig;
  const gaConfigured = Boolean(gaMeasurementId);
  const year = new Date().getFullYear();

  return (
    <footer className="ftr">
      <div className="ftr__accent" aria-hidden="true" />
      <div className="container">
        <div className="ftr__grid">
          <div className="ftr__brand">
            <Logo onDark />
            <p className="ftr__about">{siteConfig.description}</p>
            <div className="ftr__actions">
              <Link href={primaryCta.href} className="btn btn--primary">
                {primaryCta.label}
              </Link>
              <Link href={secondaryCta.href} className="btn btn--on-dark">
                {secondaryCta.label}
              </Link>
            </div>
          </div>

          <div className="ftr__links">
            <nav aria-labelledby="ftr-solutions" className="ftr__col">
              <h2 id="ftr-solutions" className="ftr__title">
                Solutions
              </h2>
              <ul>
                {footerNavigation.solutions.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-labelledby="ftr-company" className="ftr__col">
              <h2 id="ftr-company" className="ftr__title">
                Company
              </h2>
              <ul>
                {footerNavigation.company.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="ftr__col ftr__contact">
            <h2 className="ftr__title">Contact</h2>
            <ul>
              {address && (
                <li>
                  <span className="ftr__icon" aria-hidden="true">
                    <Icon name="pin" size={16} />
                  </span>
                  <span>
                    <address>
                      {address.lines.map((line) => (
                        <span key={line} className="ftr__line">
                          {line}
                        </span>
                      ))}
                    </address>
                    <a href={mapLinks(address).directions} target="_blank" rel="noopener noreferrer" className="ftr__more">
                      Get directions<span className="visually-hidden"> (opens Google Maps in a new tab)</span>
                    </a>
                  </span>
                </li>
              )}
              {contact.phone && (
                <li>
                  <span className="ftr__icon" aria-hidden="true">
                    <Icon name="phone" size={16} />
                  </span>
                  <span className="ftr__phones">
                    {phoneNumbers(contact).map((p) => (
                      <a key={p} href={telHref(p)}>
                        {p}
                      </a>
                    ))}
                  </span>
                </li>
              )}
              {contact.whatsapp && (
                <li>
                  <span className="ftr__icon" aria-hidden="true">
                    <WhatsAppIcon size={16} />
                  </span>
                  <a href={whatsappHref(contact.whatsapp)} target="_blank" rel="noopener noreferrer">
                    WhatsApp {contact.whatsapp}
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <span className="ftr__icon" aria-hidden="true">
                    <Icon name="mail" size={16} />
                  </span>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <nav className="ftr__areas" aria-label="Service areas in Maharashtra">
          <Link href="/service-areas" className="ftr__areas-title">
            Service areas in Maharashtra
          </Link>
          <ul>
            {serviceLocations.map((l) => (
              <li key={l.slug}>
                <Link href={locationHref(l.slug)}>{l.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ftr__bottom">
          <p className="ftr__legal-name">
            © {year} {legalName}. All rights reserved.
            <span className="ftr__cin">CIN {company.cin}</span>
          </p>
          <ul className="ftr__legal">
            {footerNavigation.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
            {gaConfigured && (
              <li>
                <ConsentSettingsLink className="ftr__consent" />
              </li>
            )}
            {social.map((s) => (
              <li key={s.href}>
                <a href={s.href} rel="noopener noreferrer" target="_blank">
                  {s.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="ftr__disclaimer">
          Information on this website is not medical advice. Product availability, scope and terms are confirmed directly by MedihubX.
        </p>
      </div>
    </footer>
  );
}
