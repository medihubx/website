import Link from "next/link";
import { footerNavigation, mapLinks, siteConfig, telHref } from "@/config/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function SiteFooter() {
  const { contact, social, legalName, company, address } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="stack">
            <Logo onDark />
            <p style={{ maxWidth: "26rem" }}>{siteConfig.description}</p>
            {address && (
              <address className="address">
                <strong className="footer-label">Office</strong>
                {address.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
                <a href={mapLinks(address).view} target="_blank" rel="noopener noreferrer" style={{ marginTop: "0.35rem" }}>
                  View on Google Maps<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </address>
            )}
            {(contact.email || contact.phone) && (
              <ul className="footer-contact">
                {contact.phone && (
                  <li>
                    <Icon name="phone" />
                    <a href={telHref(contact.phone)}>{contact.phone}</a>
                  </li>
                )}
                {contact.email && (
                  <li>
                    <Icon name="mail" />
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </li>
                )}
              </ul>
            )}
          </div>

          <nav aria-labelledby="footer-company">
            <h2 id="footer-company">Company</h2>
            <ul>
              {footerNavigation.company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-solutions">
            <h2 id="footer-solutions">
              <Link href="/solutions">Solutions</Link>
            </h2>
            <ul>
              {footerNavigation.solutions.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-work">
            <h2 id="footer-work">Work with us</h2>
            <ul>
              {footerNavigation.work.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {legalName}. All rights reserved. CIN: {company.cin}
          </p>
          <ul className="footer-legal">
            {footerNavigation.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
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
        <p className="footer-disclaimer">
          Information on this website is not medical advice. Product availability, scope and terms are confirmed directly by MedihubX.
        </p>
      </div>
    </footer>
  );
}
