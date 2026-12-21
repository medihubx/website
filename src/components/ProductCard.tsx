import Link from "next/link";
import { getProductCategory } from "@/config/categories";
import type { Product } from "@/lib/types";
import { Icon } from "./Icon";
import { ProductImage } from "./ProductImage";

export function ProductCard({ product, isSample, headingLevel = 3 }: { product: Product; isSample: boolean; headingLevel?: 2 | 3 }) {
  const category = getProductCategory(product.category);
  const Heading = `h${headingLevel}` as const;
  return (
    <article className="card card--link product-card">
      <ProductImage image={product.images[0]} name={product.name} />
      <div className="meta-row">
        {category && <span className="badge badge--accent">{category.name}</span>}
        {isSample && <span className="badge badge--sample">Sample entry</span>}
      </div>
      <Heading>
        <Link href={`/products/${product.slug}`} className="card__link">
          {product.name}
        </Link>
      </Heading>
      <p className="small">{product.description.length > 140 ? `${product.description.slice(0, 137).trimEnd()}…` : product.description}</p>
      <div className="card__footer">
        <span>{product.productCode ? `Code ${product.productCode}` : product.manufacturer ?? ""}</span>
        <span aria-hidden="true" style={{ color: "var(--accent)", display: "inline-flex", alignItems: "center", gap: "0.3rem", fontWeight: 600 }}>
          View details <Icon name="arrow" className="arrow" size={14} />
        </span>
      </div>
    </article>
  );
}
