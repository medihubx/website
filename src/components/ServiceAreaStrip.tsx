import Link from "next/link";
import { locationHref, serviceLocations } from "@/content/locations";
import { Icon } from "./Icon";

/** Compact list of Maharashtra focus markets with links (internal linking to the service-area pages). */
export function ServiceAreaStrip({ topic }: { topic: string }) {
  return (
    <section className="section section--tight" aria-labelledby="area-strip-title">
      <div className="container">
        <div className="area-strip card">
          <div className="stack">
            <p className="eyebrow">Service areas</p>
            <h2 id="area-strip-title" className="area-strip__title">
              {topic} across Maharashtra
            </h2>
            <p className="muted">Coordinated from Pimpri-Chinchwad, Pune. Supply to each location is confirmed per inquiry.</p>
          </div>
          <ul className="loc-links" style={{ listStyle: "none" }}>
            {serviceLocations.map((l) => (
              <li key={l.slug}>
                <Link href={locationHref(l.slug)} className="chip">
                  <Icon name="pin" size={14} /> {l.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/service-areas" className="chip">
                All service areas <Icon name="arrow" size={14} />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
