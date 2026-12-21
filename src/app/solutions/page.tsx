import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { solutionsCopy } from "@/content/pages";
import { solutionAreas, solutionHref } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pharmaceutical Supply Chain Solutions",
  description:
    "Pharmaceutical distribution, medical and surgical supplies, hospital and pharmacy procurement, and warehouse and inventory management from MedihubX, Pune.",
  path: "/solutions",
  image: { src: "/images/distribution-centre-aerial.webp", alt: "Aerial view of a large distribution centre" },
});

export default function SolutionsPage() {
  const { intro, scopeNote } = solutionsCopy;
  return (
    <>
      <PageHeader
        eyebrow={intro.eyebrow}
        title={intro.title}
        lead={intro.body}
        breadcrumbs={[{ label: "Solutions" }]}
        image={{ src: "/images/distribution-centre-aerial.webp", position: "center 55%" }}
      />

      <section className="section" aria-labelledby="areas-title">
        <div className="container stack-lg">
          <h2 id="areas-title" className="visually-hidden">
            Solution areas
          </h2>
          <ul className="area-list">
            {solutionAreas.map((a, i) => (
              <li key={a.slug}>
                <article className={`area-row${i % 2 === 1 ? " area-row--reverse" : ""}`} aria-labelledby={`area-${a.slug}`}>
                  <div className="area-row__media">
                    <Image src={a.listImage.src} alt={a.listImage.alt} fill sizes="(min-width: 960px) 50vw, 100vw" />
                  </div>
                  <div className="area-row__body stack">
                    <span className="icon-badge" aria-hidden="true">
                      <Icon name={a.icon} size={22} />
                    </span>
                    <h3 id={`area-${a.slug}`} className="h2">
                      {a.name}
                    </h3>
                    <p className="lead">{a.header.lead}</p>
                    <ul className="tag-list" aria-label={`${a.name}: services`}>
                      {a.services.items.slice(0, 6).map((s) => (
                        <li key={s.slug}>
                          <Link href={`${solutionHref(a.slug)}#${s.slug}`} className="badge">
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="btn-row">
                      <Link href={solutionHref(a.slug)} className="btn btn--primary">
                        Explore<span className="visually-hidden"> {a.name}</span> <Icon name="arrow" className="arrow" />
                      </Link>
                      <Link href={`/contact?type=${a.cta.inquiryType}`} className="btn">
                        Inquire
                      </Link>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <p className="small muted">{scopeNote}</p>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="platform-title">
        <div className="container section-head--row section-head">
          <div className="stack">
            <p className="eyebrow">Technology Platform</p>
            <h2 id="platform-title">Every solution is supported by the same web-based application</h2>
            <p className="lead">Orders, stock records, warehouse coordination and procurement are organised in one system.</p>
          </div>
          <Link href="/technology" className="btn btn--on-dark">
            How our technology works <Icon name="arrow" className="arrow" />
          </Link>
        </div>
      </section>

      <CtaBand image="/images/team-whiteboard-planning.webp" />
    </>
  );
}
