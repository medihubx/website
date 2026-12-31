import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { Notice } from "@/components/Notice";
import { PageHeader } from "@/components/PageHeader";
import { ServiceAreaStrip } from "@/components/ServiceAreaStrip";
import { ServiceCard } from "@/components/ServiceCard";
import { SolutionFeature } from "@/components/SolutionFeature";
import { StatusBadge } from "@/components/StatusBadge";
import { SupplyFlow } from "@/components/SupplyFlow";
import { enabledProductCategories } from "@/config/categories";
import { productInquiryType } from "@/lib/inquiry";
import { getSolutionArea, solutionAreas, solutionHref } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutionAreas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const area = getSolutionArea((await params).slug);
  if (!area) return {};
  return pageMetadata({
    title: area.meta.title,
    description: area.meta.description,
    path: solutionHref(area.slug),
    image: { src: area.header.image, alt: area.cardImage.alt },
  });
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const area = getSolutionArea((await params).slug);
  if (!area) notFound();

  const { header, overview, services, workflow, technology, capabilities, note, cta } = area;
  const categories = enabledProductCategories.filter((c) => area.categories?.includes(c.slug));
  const others = solutionAreas.filter((a) => a.slug !== area.slug);

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        lead={header.lead}
        breadcrumbs={[{ label: "Solutions", href: "/solutions" }, { label: area.name }]}
        image={{ src: header.image, position: header.position }}
        actions={
          <>
            <Link href={`/contact?type=${cta.inquiryType}`} className="btn btn--primary">
              {cta.label} <Icon name="arrow" className="arrow" />
            </Link>
            <a href="#services" className="btn btn--on-dark">
              {services.title}
            </a>
          </>
        }
      />

      {/* Overview */}
      <section className="section" aria-labelledby="overview-title">
        <div className="container split split--media">
          <div className="media-photo">
            <Image src={overview.image.src} alt={overview.image.alt} fill sizes="(min-width: 900px) 50vw, 100vw" />
          </div>
          <div className="stack-lg">
            <div className="stack">
              <p className="eyebrow">Overview</p>
              <h2 id="overview-title">{overview.title}</h2>
              <p className="lead">{overview.body}</p>
            </div>
            <ul className="check-list">
              {overview.points.map((pt) => (
                <li key={pt}>
                  <Icon name="check" />
                  {pt}
                </li>
              ))}
            </ul>
            {services.layout === "features" && (
              <nav aria-label={`${services.title} on this page`}>
                <ul className="jump-links">
                  {services.items.map((s) => (
                    <li key={s.slug}>
                      <a href={`#${s.slug}`}>{s.title}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>
      </section>

      {/* Hospital & pharmacy workflow */}
      {workflow && (
        <section className="section section--alt section--pattern" aria-labelledby="workflow-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{workflow.eyebrow}</p>
              <h2 id="workflow-title">{workflow.title}</h2>
              <p className="lead">{workflow.body}</p>
            </div>
            <SupplyFlow steps={workflow.steps} note={workflow.note} />
          </div>
        </section>
      )}

      {/* Services */}
      <section id="services" className={`section${workflow ? "" : " section--alt"}`} aria-labelledby="services-title">
        <div className="container stack-lg">
          <div className="section-head">
            <p className="eyebrow">{area.name}</p>
            <h2 id="services-title">{services.title}</h2>
          </div>
          {services.layout === "features" ? (
            <div className="features">
              {services.items.map((s, i) => (
                <SolutionFeature key={s.slug} service={s} index={i} reverse={i % 2 === 1} />
              ))}
            </div>
          ) : (
            <div className="grid grid--services">
              {services.items.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          )}
          {note && (
            <Notice tone="info" title={note.title}>
              {note.body}
            </Notice>
          )}
        </div>
      </section>

      {/* Technology support */}
      {technology && (
        <section className="section section--dark convergence" aria-labelledby="tech-title">
          <div className="container split split--media">
            <div className="stack-lg">
              <div className="stack">
                <p className="eyebrow">Technology-enabled</p>
                <h2 id="tech-title">{technology.title}</h2>
                <p className="lead">{technology.body}</p>
              </div>
              <ul className="check-list check-list--on-dark">
                {technology.points.map((pt) => (
                  <li key={pt}>
                    <Icon name="check" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="btn-row">
                <Link href="/technology" className="btn btn--on-dark">
                  About our technology platform <Icon name="arrow" className="arrow" />
                </Link>
              </div>
            </div>
            <div className="media-photo">
              <Image
                src={technology.image.src}
                alt={technology.image.alt}
                fill
                sizes="(min-width: 900px) 50vw, 100vw"
              />
            </div>
          </div>
        </section>
      )}

      {/* Proposed / configurable capabilities */}
      {capabilities && (
        <section className="section" aria-labelledby="capabilities-title">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Capabilities</p>
              <h2 id="capabilities-title">{capabilities.title}</h2>
              <p className="lead">{capabilities.body}</p>
            </div>
            <ul className="grid grid--3 capability-grid" style={{ listStyle: "none" }}>
              {capabilities.items.map((c) => (
                <li key={c.title} className="card capability">
                  <div className="capability__head">
                    <span className="icon-badge icon-badge--sm" aria-hidden="true">
                      <Icon name={c.icon} size={18} />
                    </span>
                    <StatusBadge status={c.status} />
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Related product categories */}
      {categories.length > 0 && (
        <section className={`section${capabilities ? " section--alt" : ""}`} aria-labelledby="categories-title">
          <div className="container">
            <div className="section-head section-head--row">
              <div className="stack">
                <p className="eyebrow">Product catalog</p>
                <h2 id="categories-title">Related product categories</h2>
              </div>
              <Link href="/products" className="btn">
                Full catalog <Icon name="arrow" className="arrow" />
              </Link>
            </div>
            <ul className={`grid grid--${Math.min(categories.length, 4)}`} style={{ listStyle: "none" }}>
              {categories.map((c) => (
                <li key={c.slug}>
                  <article className="card card--link">
                    <h3>
                      <Link href={c.slug === "medicines" ? "/products" : `/contact?type=${productInquiryType(c.slug)}&interest=${encodeURIComponent(c.name)}`} className="card__link">
                        {c.name}
                      </Link>
                    </h3>
                    <p>{c.description}</p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Other solutions */}
      <section className="section section--tight section--alt" aria-labelledby="more-title">
        <div className="container">
          <h2 id="more-title" className="h4">
            More solutions
          </h2>
          <ul className="related-solutions">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={solutionHref(o.slug)}>
                  <Icon name={o.icon} size={20} />
                  <span>{o.name}</span>
                  <Icon name="arrow" className="arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServiceAreaStrip topic={area.name} />
      <FaqSection group={area.slug} />
      <CtaBand
        title={cta.title}
        body={cta.body}
        primary={{ href: `/contact?type=${cta.inquiryType}`, label: cta.label }}
        secondary={{ href: "/partners", label: "Become a Supply Partner" }}
        image={cta.image}
      />
    </>
  );
}
