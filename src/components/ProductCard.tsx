import Image from "next/image";
import Link from "next/link";
import type { CatalogProduct } from "@/lib/types";
import { Icon } from "./Icon";

/** The contact form accepts up to 200 characters in this field. */
function inquiryHref(p: CatalogProduct) {
  const interest = [p.name, p.pack, p.company].filter(Boolean).join(" · ").slice(0, 200);
  return `/contact?type=pharmaceutical-supply&interest=${encodeURIComponent(interest)}`;
}

export function ProductCard({ product: p, categoryName }: { product: CatalogProduct; categoryName?: string }) {
  return (
    <article className="card catalog-card">
      <div className="catalog-card__media">
        {p.image ? (
          <Image src={`/images/catalog/${p.id}.webp`} alt={`${p.name} pack`} width={440} height={320} sizes="(min-width: 960px) 25vw, 50vw" />
        ) : (
          <span className="catalog-card__no-photo">
            <Icon name="pill" size={26} />
            Photo on request
          </span>
        )}
      </div>
      <p className="catalog-card__form">{categoryName ? `${categoryName} · ${p.form}` : p.form}</p>
      <h3>{p.name}</h3>
      <p className="small catalog-card__composition">{p.composition}</p>
      <dl className="catalog-card__facts">
        {p.pack && (
          <div>
            <dt>Pack</dt>
            <dd>{p.pack}</dd>
          </div>
        )}
        <div>
          <dt>Company</dt>
          <dd>{p.company}</dd>
        </div>
      </dl>
      <Link href={inquiryHref(p)} className="btn btn--sm" prefetch={false} aria-label={`Request a quote for ${p.name}`}>
        Request a quote <Icon name="arrow" className="arrow" size={14} />
      </Link>
    </article>
  );
}
