import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { Notice } from "@/components/Notice";
import { ProductCard } from "@/components/ProductCard";
import { ProductImage } from "@/components/ProductImage";
import { getProductCategory } from "@/config/categories";
import { getProductBySlug, getProducts } from "@/lib/content";
import { productInquiryType } from "@/lib/inquiry";
import { pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  try {
    const { data } = await getProducts();
    return data.map((p) => ({ slug: p.slug }));
  } catch {
    // Content source unavailable at build time: render on demand instead.
    return [];
  }
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { data: product, source } = await getProductBySlug(slug);
  if (!product) return { title: "Product not found", robots: { index: false } };
  const category = getProductCategory(product.category);
  const primary = product.images[0];
  return pageMetadata({
    title: category ? `${product.name} – ${category.name}` : product.name,
    description: `${product.name}${category ? ` (${category.name.toLowerCase()})` : ""} from MedihubX. ${product.description}`.slice(0, 160),
    path: `/products/${product.slug}`,
    // Sample catalogue entries are not real products: keep them out of search until real data is connected.
    noIndex: source === "demo",
    ...(primary ? { image: primary } : {}),
  });
}

export default async function ProductDetailPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const [{ data: product, source }, { data: all }] = await Promise.all([getProductBySlug(slug), getProducts()]);
  const category = product ? getProductCategory(product.category) : undefined;
  if (!product || !category?.enabled) notFound();

  const isSample = source === "demo";
  const [primary, ...rest] = product.images;
  const related = all.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
  const inquiryType = productInquiryType(category.slug);
  const inquiryHref = `/contact?type=${inquiryType}&interest=${encodeURIComponent(
    product.productCode ? `${product.name} (${product.productCode})` : product.name,
  )}`;

  const fields: { label: string; value: string }[] = [
    { label: "Category", value: category.name },
    ...(product.manufacturer ? [{ label: "Manufacturer", value: product.manufacturer }] : []),
    ...(product.productCode ? [{ label: "Product code", value: product.productCode }] : []),
  ];

  return (
    <>
      <div className="page-header" style={{ paddingBottom: "1.5rem" }}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Products", href: "/products" }, { label: category.name, href: `/products?category=${category.slug}` }, { label: product.name }]} />
        </div>
      </div>

      <section className="section section--tight">
        <div className="container detail">
          <div>
            <ProductImage image={primary} name={product.name} priority sizes="(min-width: 900px) 50vw, 100vw" />
            {primary?.representative && (
              <p className="small muted" style={{ marginTop: "var(--space-2)" }}>
                Representative photo of the product type, not of a specific product. Actual products and packaging are confirmed with MedihubX.
              </p>
            )}
            {rest.length > 0 && (
              <ul className="thumb-row" style={{ listStyle: "none" }} aria-label="More images">
                {rest.map((img) => (
                  <li key={img.src}>
                    <ProductImage image={img} name={product.name} ratio="1 / 1" sizes="120px" hideLabel />
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="stack-lg">
            <div className="stack">
              <div className="meta-row">
                <span className="badge badge--accent">{category.name}</span>
                {isSample && <span className="badge badge--sample">Sample entry — not a real product</span>}
              </div>
              <h1>{product.name}</h1>
              <p className="lead">{product.description}</p>
            </div>

            <dl className="spec-list">
              {fields.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="btn-row">
              <Link href={inquiryHref} className="btn btn--primary">
                Inquire about this product <Icon name="arrow" className="arrow" />
              </Link>
              <Link href="/products" className="btn">
                Back to catalog
              </Link>
            </div>

            <Notice tone="info" title="Availability is confirmed by MedihubX">
              Listing a product here does not confirm availability, pricing or supply terms. MedihubX confirms these directly in response to
              your inquiry. This information is not medical advice and does not indicate suitability for any particular use.
            </Notice>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--alt" aria-labelledby="related-title">
          <div className="container">
            <div className="section-head">
              <h2 id="related-title" style={{ fontSize: "var(--step-3)" }}>
                More in {category.name}
              </h2>
            </div>
            <ul className="grid grid--3" style={{ listStyle: "none" }}>
              {related.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} isSample={isSample} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
