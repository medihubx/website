import Image from "next/image";
import Link from "next/link";
import { serviceInquiryHref, type SolutionService } from "@/content/solutions";
import { NeedsConfirmation } from "./EditorialNote";
import { Icon } from "./Icon";

/** Alternating image + text block for one service on the solution pages. */
export function SolutionFeature({ service, index, reverse }: { service: SolutionService; index: number; reverse?: boolean }) {
  const titleId = `${service.slug}-title`;
  return (
    <article id={service.slug} className={`feature${reverse ? " feature--reverse" : ""}`} aria-labelledby={titleId}>
      {service.image && (
        <div className="feature__media">
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes="(min-width: 960px) 560px, 100vw"
            loading={index < 1 ? "eager" : "lazy"}
          />
        </div>
      )}
      <div className="feature__body stack">
        <p className="feature__index">{String(index + 1).padStart(2, "0")}</p>
        <h3 id={titleId}>{service.title}</h3>
        {service.needsConfirmation && <NeedsConfirmation />}
        <p>{service.summary}</p>
        <div className="feature__application">
          <p className="feature__label">Business application</p>
          <p>{service.application}</p>
        </div>
        <ul className="check-list">
          {service.highlights.map((h) => (
            <li key={h}>
              <Icon name="check" />
              {h}
            </li>
          ))}
        </ul>
        <div className="btn-row">
          <Link href={serviceInquiryHref(service)} className="btn btn--primary">
            Inquire about this <Icon name="arrow" className="arrow" />
          </Link>
        </div>
      </div>
    </article>
  );
}
