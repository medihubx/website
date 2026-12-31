import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Notice } from "@/components/Notice";
import { PageHeader } from "@/components/PageHeader";
import { CatalogSearch } from "@/components/ProductCatalog";
import { TradeNotice } from "@/components/TradeNotice";
import { catalogProducts, categoriesWithCounts } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Trade Product Catalogue",
  description:
    "MedihubX product catalogue by category for licensed pharmacies, hospitals and distributors: medicines, injections, supplements, skin care and more.",
  path: "/products",
  image: { src: "/images/products-medicines.webp", alt: "Blister packs of tablets and capsules" },
  // Lists prescription medicines: stays out of search until the drug licence is published and an adviser has approved it.
  noIndex: true,
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Catalog"
        title="Product catalogue"
        lead="Choose a category or search by brand or composition, then request a quote. MedihubX confirms availability, price and supply terms directly."
        breadcrumbs={[{ label: "Products" }]}
        image={{ src: "/images/products-medicines.webp", position: "center 40%" }}
      />
      <section className="section section--tight">
        <div className="container stack-lg">
          <TradeNotice />
          <CatalogSearch total={catalogProducts.length}>
            <h2 className="catalog-heading">Browse by category</h2>
            <ul className="category-grid">
              {categoriesWithCounts.map((c) => (
                <li key={c.slug}>
                  <article className="card card--link category-card">
                    <Image src={`/images/categories/${c.slug}.svg`} alt="" width={96} height={96} unoptimized />
                    <h3>
                      <Link href={`/products/${c.slug}`} className="card__link">
                        {c.name}
                      </Link>
                    </h3>
                    <p className="category-card__count">{c.count} products</p>
                  </article>
                </li>
              ))}
            </ul>
          </CatalogSearch>
          <Notice tone="info" title="How purchasing works">
            MedihubX does not sell products online. A listing does not confirm availability. Brand names and pack photos belong to their respective
            companies. For anything not listed, <Link href="/contact?type=general">send an inquiry</Link>.
          </Notice>
        </div>
      </section>
    </>
  );
}
