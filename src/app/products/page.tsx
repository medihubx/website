import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DemoContentNotice, Notice } from "@/components/Notice";
import { PageHeader } from "@/components/PageHeader";
import { ProductCatalog } from "@/components/ProductCatalog";
import { enabledProductCategories } from "@/config/categories";
import { getProducts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { CatalogSkeleton } from "./loading";

export const metadata: Metadata = pageMetadata({
  title: "Product catalog",
  description: "Browse the medical product categories MedihubX sources: medicines, surgical supplies, medical equipment and consumables.",
  path: "/products",
});

export default async function ProductsPage() {
  const { data, source } = await getProducts();
  const enabled = new Set(enabledProductCategories.map((c) => c.slug));
  const products = data.filter((p) => enabled.has(p.category));
  const categories = enabledProductCategories.map(({ id, slug, name, description }) => ({ id, slug, name, description }));

  return (
    <>
      <PageHeader
        eyebrow="Catalog"
        title="Product catalog"
        lead="Search and filter the products MedihubX can source. Availability, specifications and terms are confirmed directly by MedihubX — nothing is sold through this website."
        breadcrumbs={[{ label: "Products" }]}
      />
      <section className="section section--tight">
        <div className="container stack-lg">
          {source === "demo" && <DemoContentNotice kind="products" />}
          <Suspense fallback={<CatalogSkeleton />}>
            <ProductCatalog products={products} categories={categories} isSample={source === "demo"} />
          </Suspense>
          <Notice tone="info" title="How purchasing works">
            MedihubX does not sell products online. To check availability or receive a quote, <Link href="/contact?type=quote">send an inquiry</Link>.
            Product information on this site is not medical advice.
          </Notice>
        </div>
      </section>
    </>
  );
}
