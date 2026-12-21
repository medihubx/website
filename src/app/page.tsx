import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { NeedsConfirmation } from "@/components/EditorialNote";
import { HeroArt } from "@/components/HeroArt";
import { Icon } from "@/components/Icon";
import { enabledProductCategories } from "@/config/categories";
import { homeCopy, services } from "@/content/pages";
import { getPartners } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  ...pageMetadata({ title: siteConfig.tagline, description: siteConfig.description, path: "/" }),
  title: { absolute: `${siteConfig.name} — ${siteConfig.tagline}` },
};

export default async function HomePage() {
  const { hero, categoriesIntro, process, partners: partnersCopy } = homeCopy;
  const { data: partners } = await getPartners();

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div>
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 id="hero-title" style={{ marginTop: "1rem" }}>
              {hero.title}
            </h1>
            <p className="lead">{hero.body}</p>
            <div className="btn-row">
              <Link href="/products" className="btn btn--primary">
                Explore products <Icon name="arrow" className="arrow" />
              </Link>
              <Link href="/contact?type=quote" className="btn">
                Request a quote
              </Link>
            </div>
          </div>
          <HeroArt />
        </div>
      </section>

      <section className="section" aria-labelledby="categories-title">
        <div className="container">
          <div className="section-head section-head--row">
            <div className="stack">
              <p className="eyebrow">Catalog</p>
              <h2 id="categories-title">{categoriesIntro.title}</h2>
              <p className="lead">{categoriesIntro.body}</p>
            </div>
            <Link href="/products" className="btn">
              View full catalog <Icon name="arrow" className="arrow" />
            </Link>
          </div>
          <ul className="grid grid--4" style={{ listStyle: "none" }}>
            {enabledProductCategories.map((c, i) => (
              <li key={c.slug}>
                <article className="card card--link">
                  <span className="card__index">{String(i + 1).padStart(2, "0")}</span>
                  <h3>
                    <Link href={`/products?category=${c.slug}`} className="card__link">
                      {c.name}
                    </Link>
                  </h3>
                  <p className="small">{c.description}</p>
                  <div className="card__footer">
                    <span style={{ color: "var(--accent)", fontWeight: 600, display: "inline-flex", gap: "0.3rem", alignItems: "center" }}>
                      Browse <Icon name="arrow" className="arrow" size={14} />
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Services</p>
            <h2 id="services-title">{homeCopy.services.title}</h2>
            <p className="lead">{homeCopy.services.body}</p>
          </div>
          <div className="grid grid--3">
            {services.map((s) => (
              <article key={s.slug} className="card card--flat">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                {s.needsConfirmation && <NeedsConfirmation />}
              </article>
            ))}
          </div>
          <p style={{ marginTop: "2rem" }}>
            <Link href="/solutions">
              Read more about MedihubX solutions <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="process-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Process</p>
            <h2 id="process-title">{process.title}</h2>
            <p className="lead">{process.body}</p>
          </div>
          <ol className="steps">
            {process.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="partners-title">
        <div className="container split">
          <div className="stack">
            <p className="eyebrow">Supply partners</p>
            <h2 id="partners-title">{partnersCopy.title}</h2>
          </div>
          <div className="stack-lg">
            <p className="lead">{partnersCopy.body}</p>
            {partners.length > 0 && (
              <ul className="grid grid--2" style={{ listStyle: "none" }} aria-label="Verified MedihubX partners">
                {partners.map((p) => (
                  <li key={p.id} className="card">
                    <h3>{p.name}</h3>
                    <p className="small">{p.description}</p>
                  </li>
                ))}
              </ul>
            )}
            <div className="btn-row">
              <Link href="/partners" className="btn btn--dark">
                Become a supply partner <Icon name="arrow" className="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
