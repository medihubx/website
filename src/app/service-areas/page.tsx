import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { Icon } from "@/components/Icon";
import { MaharashtraMap } from "@/components/MaharashtraMap";
import { Notice } from "@/components/Notice";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/config/site";
import { locationHref, regions, serviceAreasHubImage, serviceLocations, type RegionKey } from "@/content/locations";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pharmaceutical Distribution in Maharashtra",
  description:
    "MedihubX coordinates medicine and medical supply for hospitals and pharmacies in Pune, Nashik, Kolhapur, Jalgaon and other Maharashtra markets from Pune.",
  path: "/service-areas",
  image: { src: serviceAreasHubImage.src, alt: "Sahyadri (Western Ghats) mountains in Maharashtra" },
});

export default function ServiceAreasPage() {
  const groups = (Object.keys(regions) as RegionKey[]).map((key) => ({
    key,
    ...regions[key],
    items: serviceLocations.filter((l) => l.region === key),
  }));

  return (
    <>
      <PageHeader
        eyebrow="Service areas"
        title="Pharmaceutical distribution across Maharashtra"
        lead={`From our office in Pimpri-Chinchwad, Pune, ${siteConfig.name} works with hospitals, pharmacies and healthcare institutions in ten focus markets across Western and North Maharashtra.`}
        breadcrumbs={[{ label: "Service areas" }]}
        image={serviceAreasHubImage}
        actions={
          <Link href="/contact?type=general" className="btn btn--primary">
            Send a supply inquiry <Icon name="arrow" className="arrow" />
          </Link>
        }
      />

      <section className="section" aria-labelledby="markets-title">
        <div className="container split loc-intro">
          <div className="stack-lg">
            <div className="stack">
              <p className="eyebrow">Focus markets</p>
              <h2 id="markets-title">One coordinating team, ten Maharashtra markets</h2>
              <p className="lead">
                Pharmacies, hospitals and institutions across these districts buy medicines, consumables and surgical supplies through
                distributors and stockists. {siteConfig.name} coordinates sourcing, stock and orders from Pune, so buyers deal with one
                organised partner wherever they are in our focus area.
              </p>
              <p className="lead">
                Each market has its own page with local information, sources and answers to common questions.
              </p>
            </div>
            {groups.map((g) => (
              <div key={g.key} className="stack">
                <h3 className="loc-sub">{g.name}</h3>
                <ul className="loc-links" style={{ listStyle: "none" }}>
                  {g.items.map((l) => (
                    <li key={l.slug}>
                      <Link href={locationHref(l.slug)} className="chip">
                        <Icon name="pin" size={14} /> {l.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <MaharashtraMap />
        </div>
      </section>

      {groups.map((g, gi) => (
        <section key={g.key} className={`section${gi === 0 ? " section--alt" : ""}`} aria-labelledby={`region-${g.key}`}>
          <div className="container stack-lg">
            <div className="section-head">
              <p className="eyebrow">Region</p>
              <h2 id={`region-${g.key}`}>{g.name}</h2>
              <p className="lead">{g.summary}</p>
            </div>
            <ul className="grid grid--4 loc-grid" style={{ listStyle: "none" }}>
              {g.items.map((l) => (
                <li key={l.slug} className="card loc-card">
                  <div className="loc-card__media">
                    <Image src={l.image.src} alt={l.image.alt} fill sizes="(min-width: 960px) 25vw, (min-width: 640px) 50vw, 100vw" />
                  </div>
                  <p className="loc-card__eyebrow">
                    <Icon name="pin" size={14} /> {l.division} division
                  </p>
                  <h3>
                    <Link href={locationHref(l.slug)} className="stretched-link">
                      {l.name}
                    </Link>
                  </h3>
                  <p>{l.summary}</p>
                  <span className="loc-card__more" aria-hidden="true">
                    View {l.name} <Icon name="arrow" size={14} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="section section--alt section--pattern" aria-labelledby="coverage-title">
        <div className="container stack-lg">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2 id="coverage-title">How we serve buyers outside Pune</h2>
          </div>
          <ol className="steps">
            <li>
              <h3>Inquiry from your city</h3>
              <p>Share products, quantities, ordering frequency and your delivery address by form, phone or email.</p>
            </li>
            <li>
              <h3>Confirmation in writing</h3>
              <p>MedihubX confirms which items it can supply, the documentation needed and the terms, before anything proceeds.</p>
            </li>
            <li>
              <h3>Coordinated from Pimpri-Chinchwad</h3>
              <p>Orders, stock and dispatch are coordinated by our Pune team using our own web-based application.</p>
            </li>
          </ol>
          <Notice tone="info" title="About coverage">
            {siteConfig.name}&apos;s only office is in Kasarwadi, Pimpri-Chinchwad, Pune. We do not have branches or warehouses in the other
            cities listed here. Delivery arrangements and timelines are agreed for each order, and regulated products are supplied only within
            the licences {siteConfig.name} holds.
          </Notice>
        </div>
      </section>

      <FaqSection group="serviceAreas" />
    </>
  );
}
