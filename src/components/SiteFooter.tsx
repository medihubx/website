import Link from "next/link";
import { footerNavigation, siteConfig } from "@/config/site";
import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  const { contact, social, legalName } = siteConfig;
  const year = new Date().getFullYear();
  const hasContact = Boolean(contact.email || contact.phone || contact.address?.length);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="stack">
            <Wordmark light />
            <p style={{ maxWidth: "26rem" }}>{siteConfig.description}</p>
            {hasContact && (
              <address style={{ fontStyle: "normal" }} className="stack">
                {contact.email && (
                  <p>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </p>
                )}
                {contact.phone && (
                  <p>
                    <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>{contact.phone}</a>
                  </p>
                )}
                {contact.address?.length ? <p>{contact.address.join(", ")}</p> : null}
              </address>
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
            <h2 id="footer-work">Work with BX</h2>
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
            © {year} {legalName || siteConfig.name}
          </p>
          <p>Information on this website is not medical advice. Product availability and terms are confirmed directly by BX.</p>
        </div>
      </div>
    </footer>
  );
}
