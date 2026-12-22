import { mapLinks, type PostalAddress } from "@/config/site";
import { Icon } from "./Icon";

/**
 * Embedded Google Map for the office address (no API key needed) with
 * "Get directions" / "Open in Google Maps" links. The iframe is lazy-loaded.
 * Note: loading the map sends a request to Google — mention this in the
 * privacy policy.
 */
export function OfficeMap({ address, title }: { address: PostalAddress; title: string }) {
  const links = mapLinks(address);
  return (
    <div className="map-card">
      <div className="map-card__frame">
        <iframe
          src={address.mapEmbedUrl ?? links.embed}
          title={`Map showing ${title}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <div className="map-card__body">
        <div className="stack">
          <p className="map-card__label">{title}</p>
          <address className="address">
            {address.lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <span>{address.country}</span>
          </address>
        </div>
        <div className="btn-row">
          <a className="btn btn--primary" href={links.directions} target="_blank" rel="noopener noreferrer">
            Get directions <Icon name="external" size={14} />
            <span className="visually-hidden"> (opens Google Maps in a new tab)</span>
          </a>
          <a className="btn" href={links.view} target="_blank" rel="noopener noreferrer">
            Open in Google Maps<span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
