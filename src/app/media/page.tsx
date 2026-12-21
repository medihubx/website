import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { DemoContentNotice } from "@/components/Notice";
import { PageHeader } from "@/components/PageHeader";
import { articleCategories } from "@/config/categories";
import { getArticles } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Media hub",
  description: "Articles and updates from MedihubX on medical supply sourcing and the supply chain.",
  path: "/media",
});

export default async function MediaPage() {
  const { data: articles, source } = await getArticles();
  const isPlaceholder = source === "demo";
  const groups = articleCategories
    .map((c) => ({ category: c, items: articles.filter((a) => a.category === c.slug) }))
    .filter((g) => g.items.length > 0);
  const uncategorised = articles.filter((a) => !articleCategories.some((c) => c.slug === a.category));

  return (
    <>
      <PageHeader eyebrow="Media hub" title="News and articles" lead="Updates and articles from MedihubX." breadcrumbs={[{ label: "Media hub" }]} />
      <section className="section section--tight">
        <div className="container stack-lg">
          {isPlaceholder && <DemoContentNotice kind="articles" />}

          {articles.length === 0 ? (
            <div className="empty-state">
              <h2 style={{ fontSize: "var(--step-2)" }}>No articles yet</h2>
              <p>Articles and updates will appear here once they are published.</p>
            </div>
          ) : (
            <>
              {groups.length > 1 && (
                <nav aria-label="Article categories">
                  <ul className="category-chips" style={{ listStyle: "none" }}>
                    {groups.map((g) => (
                      <li key={g.category.slug}>
                        <a className="chip" href={`#${g.category.slug}`}>
                          {g.category.name} <span className="chip__count">{g.items.length}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              {groups.map((g) => (
                <section key={g.category.slug} id={g.category.slug} aria-labelledby={`${g.category.slug}-title`} className="stack">
                  <h2 id={`${g.category.slug}-title`} style={{ fontSize: "var(--step-3)" }}>
                    {g.category.name}
                  </h2>
                  <ul className="grid grid--3" style={{ listStyle: "none" }}>
                    {g.items.map((a) => (
                      <li key={a.id}>
                        <ArticleCard article={a} isPlaceholder={isPlaceholder} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
              {uncategorised.length > 0 && (
                <section aria-labelledby="other-title" className="stack">
                  <h2 id="other-title" style={{ fontSize: "var(--step-3)" }}>
                    Other articles
                  </h2>
                  <ul className="grid grid--3" style={{ listStyle: "none" }}>
                    {uncategorised.map((a) => (
                      <li key={a.id}>
                        <ArticleCard article={a} isPlaceholder={isPlaceholder} />
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
