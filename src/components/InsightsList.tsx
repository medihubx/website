"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import type { Article, ArticleCategory } from "@/lib/types";
import { ArticleCard } from "./ArticleCard";

/**
 * Client-side category filter for Insights. Works on static hosting: the
 * selected topic is kept in the URL (?category=…) so filtered views can be
 * shared and bookmarked.
 */
interface Props {
  articles: Article[];
  categories: ArticleCategory[];
  isPlaceholder: boolean;
}

/** Reads ?category= in the browser (static hosting has no server at request time). */
function FromUrl(props: Props) {
  const requested = useSearchParams().get("category") ?? "";
  return <List {...props} requested={requested} />;
}

export function InsightsList(props: Props) {
  return (
    <Suspense fallback={<List {...props} requested="" />}>
      <FromUrl {...props} />
    </Suspense>
  );
}

function List({ articles, categories, isPlaceholder, requested }: Props & { requested: string }) {
  const known = categories.some((c) => c.slug === requested);
  const [active, setActive] = useState<string>(known ? requested : "");
  const [unknown, setUnknown] = useState(Boolean(requested) && !known);

  function choose(slug: string) {
    setActive(slug);
    setUnknown(false);
    const url = new URL(window.location.href);
    if (slug) url.searchParams.set("category", slug);
    else url.searchParams.delete("category");
    window.history.replaceState(null, "", url);
  }

  const activeCategory = categories.find((c) => c.slug === active);
  const visible = activeCategory ? articles.filter((a) => a.category === activeCategory.slug) : articles;
  const count = (slug: string) => articles.filter((a) => a.category === slug).length;

  return (
    <>
      <div className="category-chips" role="group" aria-label="Filter insights by category">
        <button type="button" className="chip" aria-pressed={!activeCategory} onClick={() => choose("")}>
          All topics <span className="chip__count">{articles.length}</span>
        </button>
        {categories.map((c) => (
          <button key={c.slug} type="button" className="chip" aria-pressed={active === c.slug} onClick={() => choose(c.slug)}>
            {c.name} <span className="chip__count">{count(c.slug)}</span>
          </button>
        ))}
      </div>

      {unknown && (
        <p className="muted" role="status">
          That topic does not exist, so all insights are shown.
        </p>
      )}

      <p className="catalog-status" role="status">
        {visible.length === 1 ? "1 article" : `${visible.length} articles`}
        {activeCategory ? ` in ${activeCategory.name}` : ""}
      </p>

      {visible.length === 0 ? (
        <div className="empty-state">
          <h2 style={{ fontSize: "var(--step-2)" }}>No articles {activeCategory ? `in ${activeCategory.name}` : "yet"}</h2>
          <p>Articles will appear here once they are published.</p>
          {activeCategory && (
            <p>
              <button type="button" className="btn btn--link" onClick={() => choose("")}>
                View all topics
              </button>
            </p>
          )}
        </div>
      ) : (
        <>
          <h2 className="visually-hidden">Articles</h2>
          <ul className="grid grid--3" style={{ listStyle: "none" }}>
            {visible.map((a) => (
              <li key={a.id}>
                <ArticleCard article={a} isPlaceholder={isPlaceholder} />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
