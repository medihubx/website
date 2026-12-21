import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { MaharashtraMap } from "@/components/MaharashtraMap";
import { locationHref, regions, serviceLocations } from "@/content/locations";
import { CtaBand } from "@/components/CtaBand";
import { Ecosystem } from "@/components/Ecosystem";
import { Icon } from "@/components/Icon";
import { PlatformMockup } from "@/components/PlatformMockup";
import { SupplyFlow } from "@/components/SupplyFlow";
import { phoneNumbers, siteConfig, telHref } from "@/config/site";
import { homeCopy } from "@/content/pages";
import { platformHighlights, solutionAreas, solutionHref, supplyFlowOverview } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";
import { organizationJsonLd, websiteJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({ title: homeCopy.seo.title, description: homeCopy.seo.description, path: "/" });

const whyIcons = ["pill", "chart", "hospital", "layers", "handshake", "support"] as const;

export default function HomePage() {
  const { hero, overview, verticals, technology, flow, why } = homeCopy;
  const { contact } = siteConfig;

  return (
    <>
      {/* 1 · Hero */}
      <section className="hero hero--image" aria-labelledby="hero-title">
        {/* Decorative background photo (stock image, see SEO/IMAGE-ASSETS.md). */}
        <Image src="/images/warehouse-cartons-racking.webp" alt="" fill priority sizes="100vw" className="hero__bg" />
        <div className="hero__overlay" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 id="hero-title">{hero.title}</h1>
            <p className="lead">{hero.body}</p>
            <div className="btn-row">
              <Link href="/solutions" className="btn btn--primary btn--lg">
                Explore Our Solutions <Icon name="arrow" className="arrow" />
              </Link>
              <Link href="/partners" className="btn btn--on-dark btn--lg">
                Become a Supply Partner
              </Link>
              <Link href="/contact" className="btn btn--link-on-dark btn--lg">
                Contact Our Team
              </Link>
            </div>
            <ul className="hero__contact" aria-label="Contact MedihubX">
              {contact.phone && (
                <li>
                  <Icon name="phone" />
                  <span>
                    {phoneNumbers(contact).map((p, i) => (
                      <span key={p}>
                        {i > 0 && " / "}
                        <a href={telHref(p)}>{p}</a>
                      </span>
                    ))}
                  </span>
                </li>
              )}
              {contact.email && (
                <li>
                  <Icon name="mail" />
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
              )}
            </ul>
          </div>

          {/* Original composition: pharmacy stock and warehouse operations. */}
          <ul className="hero__collage" aria-label="Featured solutions">
            <li className="hero__tile hero__tile--a">
              <Link href="/solutions/pharmaceutical-distribution">
                <Image
                  src="/images/hero-pharma-storeroom.webp"
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 960px) 320px, 50vw"
                  style={{ objectPosition: "68% center" }}
                />
                <span className="hero__tile-label">
                  <Icon name="pill" /> Pharmaceutical Distribution
                </span>
              </Link>
            </li>
            <li className="hero__tile hero__tile--b">
              <Link href="/solutions/warehouse-inventory">
                <Image src="/images/warehouse-team-aisle.webp" alt="" fill priority sizes="(min-width: 960px) 320px, 50vw" />
                <span className="hero__tile-label">
                  <Icon name="warehouse" /> Warehouse &amp; Inventory
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* 2 · Business overview — supply-chain ecosystem */}
      <section className="section" aria-labelledby="overview-title">
        <div className="container stack-lg">
          <div className="section-head section-head--center">
            <p className="eyebrow">{overview.eyebrow}</p>
            <h2 id="overview-title">{overview.title}</h2>
            <p className="lead">{overview.body}</p>
          </div>
          <Ecosystem />
        </div>
      </section>

      {/* 3 · Core business verticals */}
      <section className="section section--alt" aria-labelledby="verticals-title">
        <div className="container">
          <div className="section-head section-head--row">
            <div className="stack">
              <p className="eyebrow">{verticals.eyebrow}</p>
              <h2 id="verticals-title">{verticals.title}</h2>
              <p className="lead">{verticals.body}</p>
            </div>
            <Link href="/products" className="btn">
              Browse the product catalog <Icon name="arrow" className="arrow" />
            </Link>
          </div>
          <ul className="grid grid--4 area-cards" style={{ listStyle: "none" }}>
            {solutionAreas.map((a) => (
              <li key={a.slug}>
                <article className="card card--link card--media area-card">
                  <div className="card__media">
                    <Image src={a.cardImage.src} alt={a.cardImage.alt} fill sizes="(min-width: 1100px) 300px, (min-width: 640px) 50vw, 100vw" />
                  </div>
                  <div className="card__body">
                    <span className="icon-badge icon-badge--sm" aria-hidden="true">
                      <Icon name={a.icon} size={18} />
                    </span>
                    <h3>
                      <Link href={solutionHref(a.slug)} className="card__link">
                        {a.name}
                      </Link>
                    </h3>
                    <p>{a.summary}</p>
                    <span className="card__more" aria-hidden="true">
                      Explore <Icon name="arrow" className="arrow" />
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4 · Technology-enabled supply chain */}
      <section className="section section--dark" aria-labelledby="technology-title">
        <div className="container split split--media">
          <div className="stack-lg">
            <div className="stack">
              <p className="eyebrow">{technology.eyebrow}</p>
              <h2 id="technology-title">{technology.title}</h2>
              <p className="lead">{technology.body}</p>
            </div>
            <ul className="tech-list">
              {platformHighlights.map((h) => (
                <li key={h.title}>
                  <span className="icon-badge icon-badge--sm" aria-hidden="true">
                    <Icon name={h.icon} size={18} />
                  </span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="small on-dark-muted">{technology.note}</p>
            <div className="btn-row">
              <Link href="/technology" className="btn btn--on-dark">
                Explore the technology platform <Icon name="arrow" className="arrow" />
              </Link>
            </div>
          </div>
          <PlatformMockup />
        </div>
      </section>

      {/* 5 · How our supply chain works */}
      <section className="section section--pattern" aria-labelledby="flow-title">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow">{flow.eyebrow}</p>
            <h2 id="flow-title">{flow.title}</h2>
            <p className="lead">{flow.body}</p>
          </div>
          <SupplyFlow steps={supplyFlowOverview} note={flow.note} />
        </div>
      </section>

      {/* 6 · Why work with us */}
      <section className="section section--alt" aria-labelledby="why-title">
        <div className="container split split--media">
          <div className="media-photo media-photo--tall">
            <Image
              src="/images/pharmacy-dispensary.webp"
              alt="Pharmacist taking a medicine carton from a pharmacy shelf"
              fill
              sizes="(min-width: 900px) 50vw, 100vw"
            />
          </div>
          <div className="stack-lg">
            <div className="stack">
              <p className="eyebrow">{why.eyebrow}</p>
              <h2 id="why-title">{why.title}</h2>
            </div>
            <ul className="value-list value-list--2">
              {why.items.map((item, i) => (
                <li key={item.title}>
                  <span className="icon-badge icon-badge--sm" aria-hidden="true">
                    <Icon name={whyIcons[i] ?? "check"} size={18} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p className="muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7 · Partnership CTA */}
      <section className="section section--alt" aria-labelledby="areas-title">
        <div className="container split loc-intro">
          <div className="stack-lg">
            <div className="stack">
              <p className="eyebrow">{homeCopy.areas.eyebrow}</p>
              <h2 id="areas-title">{homeCopy.areas.title}</h2>
              <p className="lead">{homeCopy.areas.body}</p>
            </div>
            {(["western", "north"] as const).map((r) => (
              <div key={r} className="stack">
                <h3 className="loc-sub">{regions[r].name}</h3>
                <ul className="loc-links" style={{ listStyle: "none" }}>
                  {serviceLocations
                    .filter((l) => l.region === r)
                    .map((l) => (
                      <li key={l.slug}>
                        <Link href={locationHref(l.slug)} className="chip">
                          <Icon name="pin" size={14} /> {l.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
            <div>
              <Link href="/service-areas" className="btn">
                All service areas <Icon name="arrow" className="arrow" />
              </Link>
            </div>
          </div>
          <MaharashtraMap />
        </div>
      </section>

      <FaqSection group="home" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationJsonLd, websiteJsonLd]).replace(/</g, "\\u003c") }}
      />
      <CtaBand image="/images/team-conference-room.webp" />
    </>
  );
}
