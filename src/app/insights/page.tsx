import type { Metadata } from "next";
import { InsightsList } from "@/components/InsightsList";
import { DemoContentNotice } from "@/components/Notice";
import { PageHeader } from "@/components/PageHeader";
import { articleCategories } from "@/config/categories";
import { getArticles } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pharmaceutical Supply Chain Insights for India",
  description:
    "Guides on pharmaceutical distribution, hospital and pharmacy procurement, warehouse and inventory management, and medical supplies in India's healthcare supply chain.",
  path: "/insights",
});

export default async function InsightsPage() {
  const { data: articles, source } = await getArticles();
  const isPlaceholder = source === "demo";

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Pharmaceutical supply chain insights"
        lead="Perspectives on pharmaceutical distribution, healthcare procurement, warehousing, inventory and supply-chain technology."
        breadcrumbs={[{ label: "Insights" }]}
        image={{ src: "/images/hero-warehouse.webp", position: "center 50%" }}
      />
      <section className="section section--tight">
        <div className="container stack-lg">
          {isPlaceholder && <DemoContentNotice kind="articles" />}
          <InsightsList articles={articles} categories={articleCategories} isPlaceholder={isPlaceholder} />
        </div>
      </section>
    </>
  );
}
