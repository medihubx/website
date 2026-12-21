import { faqs, type FaqGroup, type FaqKey } from "@/content/faqs";

/**
 * Visible FAQ list with matching FAQPage structured data.
 * Uses native <details>, so it works without JavaScript and with the keyboard.
 * The structured data describes exactly the questions and answers shown on the page.
 */
type FaqSectionProps =
  | { group: FaqKey; data?: never; id?: never; tone?: "plain" | "alt" }
  | { group?: never; data: FaqGroup; id: string; tone?: "plain" | "alt" };

export function FaqSection({ group, data, id, tone = "plain" }: FaqSectionProps) {
  const faq: FaqGroup = data ?? faqs[group as FaqKey];
  const { title, items, intro } = faq;
  const headingId = `faq-${id ?? group}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer.replace(/\n\s*\n/g, " ") },
    })),
  };
  return (
    <section className={`section${tone === "alt" ? " section--alt" : ""}`} aria-labelledby={headingId}>
      <div className="container faq">
        <div className="faq__head">
          <p className="eyebrow">FAQ</p>
          <h2 id={headingId}>{title}</h2>
          {intro && <p className="lead">{intro}</p>}
        </div>
        <div className="faq__list">
          {items.map((f, i) => (
            <details key={f.question} className="faq__item" {...(i === 0 ? { open: true } : {})}>
              <summary>
                <h3 className="faq__q">{f.question}</h3>
              </summary>
              <div className="faq__a">
                {f.answer.split(/\n\s*\n/).map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
                {f.source && (
                  <p className="faq__source">
                    Source:{" "}
                    <a href={f.source.href} target="_blank" rel="noopener noreferrer">
                      {f.source.label}
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </section>
  );
}
