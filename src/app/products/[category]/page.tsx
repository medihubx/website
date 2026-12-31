import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ProductList } from "@/components/ProductCatalog";
import { TradeNotice } from "@/components/TradeNotice";
import { categoriesWithCounts, productsInCategory } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return categoriesWithCounts.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[category]">): Promise<Metadata> {
  const { category: slug } = await params;
  const category = categoriesWithCounts.find((c) => c.slug === slug);
  if (!category) return { title: "Category not found", robots: { index: false } };
  return pageMetadata({
    title: `${category.name} – Trade Catalogue`,
    description: `${category.name} products in the MedihubX trade catalogue for licensed pharmacies, hospitals and distributors. ${category.description}`,
    path: `/products/${category.slug}`,
    noIndex: true,
  });
}

export default async function CategoryPage({ params }: PageProps<"/products/[category]">) {
  const { category: slug } = await params;
  const category = categoriesWithCounts.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Product catalogue"
        title={category.name}
        lead={category.description}
        breadcrumbs={[{ label: "Products", href: "/products" }, { label: category.name }]}
      />
      <section className="section section--tight">
        <div className="container stack-lg">
          <TradeNotice />
          <ProductList key={category.slug} products={productsInCategory(category.slug)} />
          <nav aria-labelledby="other-categories">
            <h2 id="other-categories" className="catalog-heading">
              Other categories
            </h2>
            <ul className="category-chips" style={{ listStyle: "none" }}>
              {categoriesWithCounts
                .filter((c) => c.slug !== category.slug)
                .map((c) => (
                  <li key={c.slug}>
                    <Link href={`/products/${c.slug}`} className="chip" prefetch={false}>
                      {c.name} <span className="chip__count">{c.count}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
