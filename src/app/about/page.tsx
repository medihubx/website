import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { EditorialNote } from "@/components/EditorialNote";
import { PageHeader } from "@/components/PageHeader";
import { aboutCopy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About BX",
  description: "BX connects medical product manufacturers and distributors with clinics, hospitals, pharmacies and other healthcare buyers.",
  path: "/about",
});

export default function AboutPage() {
  const { intro, purpose, values } = aboutCopy;
  return (
    <>
      <PageHeader eyebrow="About" title={intro.title} lead={intro.body} breadcrumbs={[{ label: "About" }]} />

      <section className="section" aria-labelledby="purpose-title">
        <div className="container split">
          <div className="stack">
            <h2 id="purpose-title">{purpose.title}</h2>
            <EditorialNote />
          </div>
          <div className="prose">
            {purpose.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="values-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Values</p>
            <h2 id="values-title">How BX works</h2>
            <EditorialNote>Editable values — confirm with BX</EditorialNote>
          </div>
          <ul className="grid grid--4" style={{ listStyle: "none" }}>
            {values.map((v) => (
              <li key={v.title} className="card card--flat">
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Want to work with BX?" />
    </>
  );
}
