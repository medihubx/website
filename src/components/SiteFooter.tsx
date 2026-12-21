import Link from "next/link";
import { footerNavigation, mapLinks, siteConfig } from "@/config/site";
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
              <p>
                {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
                {contact.email && contact.phone && " · "}
                {contact.phone && <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>{contact.phone}</a>}
              </p>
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
          <nav aria-labelledby="footer-legal">
            <h2 id="footer-legal">Legal</h2>
            <ul>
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
          </nav>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {legalName}. CIN: {company.cin}
          </p>
          <p>Information on this website is not medical advice. Product availability and terms are confirmed directly by MedihubX.</p>
        </div>
      </div>
    </footer>
  );
}
