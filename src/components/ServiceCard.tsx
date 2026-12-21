import Link from "next/link";
import { serviceInquiryHref, type SolutionService } from "@/content/solutions";
import { NeedsConfirmation } from "./EditorialNote";
import { Icon } from "./Icon";

/** Compact service card (icon, summary, application, highlights, inquiry link). */
export function ServiceCard({ service }: { service: SolutionService }) {
  const titleId = `${service.slug}-title`;
  return (
    <article id={service.slug} className="card service-tile" aria-labelledby={titleId}>
      <span className="icon-badge" aria-hidden="true">
        <Icon name={service.icon ?? "check"} size={22} />
      </span>
      <h3 id={titleId}>{service.title}</h3>
      {service.needsConfirmation && <NeedsConfirmation />}
      <p>{service.summary}</p>
      <p className="service-tile__application">
        <strong>Business application: </strong>
        {service.application}
      </p>
      <ul className="check-list check-list--compact">
        {service.highlights.map((h) => (
          <li key={h}>
            <Icon name="check" />
            {h}
          </li>
        ))}
      </ul>
      <Link href={serviceInquiryHref(service)} className="btn btn--link service-tile__cta">
        Inquire<span className="visually-hidden"> about {service.title}</span> <Icon name="arrow" className="arrow" />
      </Link>
    </article>
  );
}
