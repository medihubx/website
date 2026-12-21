import type { LegalDocument } from "@/content/legal";
import { formatDate } from "@/lib/seo";
import { Notice } from "./Notice";
import { PageHeader } from "./PageHeader";

export function LegalPage({ doc }: { doc: LegalDocument }) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={doc.title} breadcrumbs={[{ label: doc.title }]} pattern />
      <section className="section section--tight">
        <div className="container stack-lg">
          {!doc.approved && (
            <Notice title="Draft structure — not a finalised policy">
              This page is an outline awaiting legal review. It is not legal advice and does not yet describe MedihubX&apos;s actual practices.
              Bracketed text marks content that must be written and approved before launch.
            </Notice>
          )}
          {doc.approved && doc.lastUpdated && (
            <p className="small muted">
              Last updated <time dateTime={doc.lastUpdated}>{formatDate(doc.lastUpdated)}</time>
            </p>
          )}
          <div className="prose">
            {doc.sections.map((s) => (
              <section key={s.heading} aria-labelledby={`${s.heading.toLowerCase().replace(/\W+/g, "-")}`}>
                <h2 id={s.heading.toLowerCase().replace(/\W+/g, "-")}>{s.heading}</h2>
                {s.body.map((p) => (
                  <p key={p} className={!doc.approved ? "muted" : undefined}>
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
