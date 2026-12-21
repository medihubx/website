import type { Metadata } from "next";
import { InsightsList } from "@/components/InsightsList";
import { DemoContentNotice } from "@/components/Notice";
import { PageHeader } from "@/components/PageHeader";
import { articleCategories } from "@/config/categories";
import { getArticles } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description:
    "Insights from MedihubX on pharmaceutical distribution, pharmacy supply chains, healthcare procurement, warehouse and inventory management, medical supply distribution and healthcare technology.",
  path: "/insights",
});

export default async function InsightsPage() {
  const { data: articles, source } = await getArticles();
  const isPlaceholder = source === "demo";

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Media and insights"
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
