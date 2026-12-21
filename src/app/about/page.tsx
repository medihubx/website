import type { Metadata } from "next";
import Link from "next/link";
import { CompanyFacts } from "@/components/CompanyFacts";
import { CtaBand } from "@/components/CtaBand";
import { DirectorCard } from "@/components/DirectorCard";
import { Icon } from "@/components/Icon";
import { OfficeMap } from "@/components/OfficeMap";
import { PageHeader } from "@/components/PageHeader";
import { enabledProductCategories } from "@/config/categories";
import { siteConfig } from "@/config/site";
import { directors } from "@/content/leadership";
import { aboutCopy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About MedihubX",
  description:
    "MedihubX (Medihubx Private Limited) is a Pune-based medical supply-chain company connecting manufacturers and distributors with clinics, hospitals and pharmacies. Meet our directors.",
  path: "/about",
});

export default function AboutPage() {
  const { intro, overview, purpose, values, leadership } = aboutCopy;
  const { address } = siteConfig;

  return (
    <>
      <PageHeader
        eyebrow={intro.eyebrow}
        title={intro.title}
        lead={intro.body}
        breadcrumbs={[{ label: "About" }]}
        actions={
          <>
            <a href="#leadership" className="btn">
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
            <ul className="tag-list" aria-label="Product areas">
              {enabledProductCategories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/products?category=${c.slug}`} className="badge badge--accent">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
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

      <section className="section" aria-labelledby="values-title">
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

      <section id="leadership" className="section section--alt" aria-labelledby="leadership-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Board of directors</p>
            <h2 id="leadership-title">{leadership.title}</h2>
            <p className="lead">{leadership.body}</p>
          </div>
          <div className="directors">
            {directors.map((d) => (
              <DirectorCard key={d.id} director={d} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="facts-title">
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
        <section className="section section--alt" aria-labelledby="office-title">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Location</p>
              <h2 id="office-title">Our office in Pune</h2>
            </div>
            <OfficeMap address={address} title={`${siteConfig.name} office`} />
          </div>
        </section>
      )}

      <CtaBand title="Want to work with MedihubX?" />
    </>
  );
}
