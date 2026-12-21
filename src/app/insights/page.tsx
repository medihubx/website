import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { DemoContentNotice } from "@/components/Notice";
import { PageHeader } from "@/components/PageHeader";
import { articleCategories, getArticleCategory } from "@/config/categories";
import { getArticles } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description:
    "Insights from MedihubX on pharmaceutical distribution, pharmacy supply chains, healthcare procurement, warehouse and inventory management, medical supply distribution and healthcare technology.",
  path: "/insights",
});

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function InsightsPage({ searchParams }: PageProps<"/insights">) {
  const params = await searchParams;
  const requested = first(params.category);
  const active = requested ? getArticleCategory(requested) : undefined;

  const { data: articles, source } = await getArticles();
  const isPlaceholder = source === "demo";
  const counts = new Map(articleCategories.map((c) => [c.slug, articles.filter((a) => a.category === c.slug).length]));
  const visible = active ? articles.filter((a) => a.category === active.slug) : articles;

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

          <nav aria-label="Filter insights by category">
            <ul className="category-chips" style={{ listStyle: "none" }}>
              <li>
                <Link className="chip" href="/insights" aria-current={!active ? "page" : undefined} scroll={false}>
                  All topics <span className="chip__count">{articles.length}</span>
                </Link>
              </li>
              {articleCategories.map((c) => (
                <li key={c.slug}>
                  <Link
                    className="chip"
                    href={`/insights?category=${c.slug}`}
                    aria-current={active?.slug === c.slug ? "page" : undefined}
                    scroll={false}
                  >
                    {c.name} <span className="chip__count">{counts.get(c.slug) ?? 0}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {requested && !active && (
            <p className="muted" role="status">
              That topic does not exist, so all insights are shown.
            </p>
          )}

          <p className="catalog-status" role="status">
            {visible.length === 1 ? "1 article" : `${visible.length} articles`}
            {active ? ` in ${active.name}` : ""}
          </p>

          {visible.length === 0 ? (
            <div className="empty-state">
              <h2 style={{ fontSize: "var(--step-2)" }}>No articles {active ? `in ${active.name}` : "yet"}</h2>
              <p>Articles will appear here once they are published.</p>
              {active && (
                <p>
                  <Link href="/insights">View all topics</Link>
                </p>
              )}
            </div>
          ) : (
            <ul className="grid grid--3" style={{ listStyle: "none" }}>
              {visible.map((a) => (
                <li key={a.id}>
                  <ArticleCard article={a} isPlaceholder={isPlaceholder} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
