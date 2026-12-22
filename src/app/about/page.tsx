import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CompanyFacts } from "@/components/CompanyFacts";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { LeadershipShowcase } from "@/components/LeadershipShowcase";
import { OfficeMap } from "@/components/OfficeMap";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/config/site";
import { directors } from "@/content/leadership";
import { aboutCopy } from "@/content/pages";
import { solutionAreas, solutionHref } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us – Pharmaceutical Distributor in Pune",
  description:
    "Medihubx Private Limited is a pharmaceutical distribution and healthcare supply-chain company in Pimpri-Chinchwad, Pune: our mission, values and directors.",
  path: "/about",
  image: { src: "/images/about-team-meeting.webp", alt: "Business team in discussion around a meeting table" },
});

export default function AboutPage() {
  const { intro, overview, focus, purpose, values, philosophy, technology, leadership } = aboutCopy;
  const { address } = siteConfig;

  return (
    <>
      <PageHeader
        eyebrow={intro.eyebrow}
        title={intro.title}
        lead={intro.body}
        breadcrumbs={[{ label: "About Us" }]}
        image={{ src: "/images/about-team-meeting.webp", position: "center 35%" }}
        actions={
          <>
            <a href="#leadership" className="btn btn--on-dark">
              Meet our directors
            </a>
            <Link href="/contact" className="btn btn--primary">
              Contact us <Icon name="arrow" className="arrow" />
            </Link>
          </>
        }
      />

      <section className="section" aria-labelledby="overview-title">
        <div className="container split">
          <div className="stack">
            <p className="eyebrow">Company</p>
            <h2 id="overview-title">{overview.title}</h2>
          </div>
          <div className="stack-lg">
            <div className="prose">
              {overview.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="tag-list" aria-label="Solution areas">
              {solutionAreas.map((a) => (
                <li key={a.slug}>
                  <Link href={solutionHref(a.slug)} className="badge badge--accent">
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="focus-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Our focus</p>
            <h2 id="focus-title">What MedihubX does</h2>
          </div>
          <ul className="grid grid--4" style={{ listStyle: "none" }}>
            {focus.map((f, i) => (
              <li key={f.title} className="card card--flat">
                <span className="icon-badge icon-badge--sm" aria-hidden="true">
                  <Icon name={(["pill", "network", "hospital", "chart"] as const)[i] ?? "check"} size={18} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--dark" aria-label="Mission and vision">
        <div className="container grid grid--2">
          {[purpose.mission, purpose.vision].map((item) => (
            <div key={item.title} className="card card--flat">
              <p className="eyebrow">{item.title}</p>
              <p className="statement">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="philosophy-title">
        <div className="container split split--media">
          <div className="media-photo">
            <Image
              src="/images/team-workshop-table.webp"
              alt="Colleagues working through a plan together at a meeting table"
              fill
              sizes="(min-width: 900px) 50vw, 100vw"
            />
          </div>
          <div className="stack-lg">
            <div className="stack">
              <p className="eyebrow">Approach</p>
              <h2 id="philosophy-title">{philosophy.title}</h2>
              <p className="lead">{philosophy.body}</p>
            </div>
            <ul className="check-list">
              {philosophy.points.map((pt) => (
                <li key={pt}>
                  <Icon name="check" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--alt section--pattern" aria-labelledby="values-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Values</p>
            <h2 id="values-title">What guides our work</h2>
          </div>
          <ul className="grid grid--4" style={{ listStyle: "none" }}>
            {values.map((v, i) => (
              <li key={v.title} className="card card--flat">
                <span className="card__index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="technology" className="section section--dark convergence" aria-labelledby="technology-title">
        <div className="container split split--media">
          <div className="stack-lg">
            <div className="stack">
              <p className="eyebrow">Technology</p>
              <h2 id="technology-title">{technology.title}</h2>
              <p className="lead">{technology.body}</p>
            </div>
            <div className="btn-row">
              <Link href="/technology" className="btn btn--primary">
                Technology Platform <Icon name="arrow" className="arrow" />
              </Link>
              <Link href="/solutions/warehouse-inventory" className="btn btn--on-dark">
                Warehouse &amp; Inventory
              </Link>
            </div>
          </div>
          <div className="media-photo">
            <Image
              src="/images/operations-clipboard-review.webp"
              alt="Operations manager reviewing documents on a clipboard"
              fill
              sizes="(min-width: 900px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section id="leadership" className="section section--dark leadership" aria-labelledby="leadership-title">
        <div className="container stack-lg">
          <div className="section-head section-head--row">
            <div className="stack">
              <p className="eyebrow">Board of directors</p>
              <h2 id="leadership-title">{leadership.title}</h2>
              <p className="lead">{leadership.body}</p>
            </div>
            <p className="small leadership__hint">Select a director to read their message.</p>
          </div>
          <LeadershipShowcase directors={directors} companyName={siteConfig.legalName} />
          <p>
            <Link href="/leadership" className="btn btn--on-dark">
              View the leadership portfolio
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="facts-title">
        <div className="container split">
          <div className="stack">
            <p className="eyebrow">Corporate information</p>
            <h2 id="facts-title">Company details</h2>
            <p className="muted">As recorded with the Ministry of Corporate Affairs, Government of India.</p>
          </div>
          <CompanyFacts />
        </div>
      </section>

      {address && (
        <section className="section" aria-labelledby="office-title">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Location</p>
              <h2 id="office-title">Our office in Pune</h2>
            </div>
            <OfficeMap address={address} title={`${siteConfig.name} office`} />
          </div>
        </section>
      )}

      <CtaBand image="/images/team-office-discussion.webp" />
    </>
  );
}
