import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { NeedsConfirmation } from "@/components/EditorialNote";
import { Notice } from "@/components/Notice";
import { PageHeader } from "@/components/PageHeader";
import { solutionsCopy, type CopyItem } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Solutions",
  description: "Product sourcing, distribution coordination and supply-chain partnership for medical buyers and supply partners.",
  path: "/solutions",
});

function ServiceList({ items }: { items: readonly CopyItem[] }) {
  return (
    <ul className="grid" style={{ listStyle: "none" }}>
      {items.map((item) => (
        <li key={item.title} className="card">
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          {item.needsConfirmation && <NeedsConfirmation />}
        </li>
      ))}
    </ul>
  );
}

export default function SolutionsPage() {
  const { intro, buyers, partners, scopeNote } = solutionsCopy;
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title={intro.title}
        lead={intro.body}
        breadcrumbs={[{ label: "Solutions" }]}
        actions={
          <>
            <a href="#buyers" className="btn">
              For medical buyers
            </a>
            <a href="#partners" className="btn">
              For supply partners
            </a>
          </>
        }
      />

      <section id="buyers" className="section" aria-labelledby="buyers-title">
        <div className="container split">
          <div className="stack">
            <p className="eyebrow">Buyers</p>
            <h2 id="buyers-title">{buyers.title}</h2>
            <p className="lead">{buyers.body}</p>
            <div className="btn-row">
              <Link href="/contact?type=quote" className="btn btn--primary">
                Request a quote
              </Link>
              <Link href="/products" className="btn">
                Explore products
              </Link>
            </div>
          </div>
          <ServiceList items={buyers.items} />
        </div>
      </section>

      <section id="partners" className="section section--alt" aria-labelledby="partners-title">
        <div className="container split">
          <div className="stack">
            <p className="eyebrow">Supply partners</p>
            <h2 id="partners-title">{partners.title}</h2>
            <p className="lead">{partners.body}</p>
            <div className="btn-row">
              <Link href="/partners" className="btn btn--dark">
                Become a supply partner
              </Link>
            </div>
          </div>
          <ServiceList items={partners.items} />
        </div>
      </section>

      <section className="section section--tight" aria-label="Scope of services">
        <div className="container">
          <Notice tone="info" title="About the scope of these services">
            {scopeNote}
          </Notice>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
