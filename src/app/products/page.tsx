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
  title: "B2B Medicine & Medical Supplies Catalogue",
  description:
    "Product categories MedihubX supplies to businesses: pharmaceutical medicines, surgical products, medical consumables, hospital supplies and healthcare equipment.",
  path: "/products",
  image: { src: "/images/products-medicines.webp", alt: "Blister packs of tablets and capsules" },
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
        title="B2B medicine and medical supplies catalogue"
        lead="Search and filter the pharmaceutical and medical supply categories MedihubX supplies to pharmacies, hospitals and institutions. Availability, specifications and terms are confirmed directly by MedihubX — there is no online ordering, cart or prescription service."
        breadcrumbs={[{ label: "Products" }]}
        image={{ src: "/images/products-medicines.webp", position: "center 40%" }}
      />
      <section className="section section--tight">
        <div className="container stack-lg">
          {source === "demo" && <DemoContentNotice kind="products" />}
          <Suspense fallback={<CatalogSkeleton />}>
            <ProductCatalog products={products} categories={categories} isSample={source === "demo"} />
          </Suspense>
          <Notice tone="info" title="How purchasing works">
            MedihubX does not sell products online. To check availability or receive a quote, <Link href="/contact?type=general">send an inquiry</Link>.
            Product information on this site is not medical advice.
          </Notice>
        </div>
      </section>
    </>
  );
}
