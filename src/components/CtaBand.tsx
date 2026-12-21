import Link from "next/link";
import { Icon } from "./Icon";

export function CtaBand({
  title = "Looking for specific products, or able to supply them?",
  body = "Tell MedihubX what you need or what you offer. Availability and terms are confirmed directly with you.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="section section--dark" aria-labelledby="cta-title">
      <div className="container cta-band">
        <div className="stack">
          <h2 id="cta-title">{title}</h2>
          <p>{body}</p>
        </div>
        <div className="btn-row">
          <Link href="/contact?type=quote" className="btn btn--primary">
            Request a quote <Icon name="arrow" className="arrow" />
          </Link>
          <Link href="/partners" className="btn btn--on-dark">
            Become a supply partner
          </Link>
        </div>
      </div>
    </section>
  );
}
