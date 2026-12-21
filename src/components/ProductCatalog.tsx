"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDeferredValue, useMemo, useState } from "react";
import type { Product, ProductCategory } from "@/lib/types";
import { Icon } from "./Icon";
import { ProductCard } from "./ProductCard";
import { productInquiryType } from "@/lib/inquiry";

interface ProductCatalogProps {
  products: Product[];
  categories: ProductCategory[];
  isSample: boolean;
}

function normalise(s: string) {
  return s.toLocaleLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
}

export function ProductCatalog({ products, categories, isSample }: ProductCatalogProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialCategory = searchParams.get("category") ?? "";
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState(categories.some((c) => c.slug === initialCategory) ? initialCategory : "");
  const deferredQuery = useDeferredValue(query);

  function syncUrl(next: { q?: string; category?: string }) {
    const params = new URLSearchParams(searchParams.toString());
    const q = next.q ?? query;
    const cat = next.category ?? category;
    if (q.trim()) params.set("q", q.trim());
    else params.delete("q");
    if (cat) params.set("category", cat);
    else params.delete("category");
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const searchIndex = useMemo(
    () =>
      products.map((p) => ({
        product: p,
        text: normalise([p.name, p.description, p.manufacturer, p.productCode].filter(Boolean).join(" ")),
      })),
    [products],
  );

  const terms = normalise(deferredQuery).split(/\s+/).filter(Boolean);
  const matchesQuery = (text: string) => terms.every((t) => text.includes(t));

  const queryMatches = searchIndex.filter((e) => matchesQuery(e.text)).map((e) => e.product);
  const results = category ? queryMatches.filter((p) => p.category === category) : queryMatches;
  const counts = new Map<string, number>();
  for (const p of queryMatches) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);

  const activeCategory = categories.find((c) => c.slug === category);
  const hasFilters = Boolean(query.trim() || category);

  function clearAll() {
    setQuery("");
    setCategory("");
    router.replace(pathname, { scroll: false });
  }

  return (
    <div>
      <form className="catalog-toolbar" role="search" aria-label="Product catalog" onSubmit={(e) => e.preventDefault()}>
        <div className="field">
          <label htmlFor="catalog-search">Search products</label>
          <div style={{ position: "relative" }}>
            <Icon name="search" style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
            <input
              id="catalog-search"
              className="input"
              type="search"
              value={query}
              placeholder="Name, description, manufacturer or code"
              autoComplete="off"
              style={{ paddingLeft: "2.4rem" }}
              onChange={(e) => {
                setQuery(e.target.value);
                syncUrl({ q: e.target.value });
              }}
            />
          </div>
        </div>
        <div className="field">
          <label htmlFor="catalog-category">Category</label>
          <select
            id="catalog-category"
            className="select"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              syncUrl({ category: e.target.value });
            }}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="category-chips" role="group" aria-label="Quick category filter">
          <button
            type="button"
            className="chip"
            aria-pressed={category === ""}
            onClick={() => {
              setCategory("");
              syncUrl({ category: "" });
            }}
          >
            All <span className="chip__count">{queryMatches.length}</span>
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              className="chip"
              aria-pressed={category === c.slug}
              onClick={() => {
                setCategory(c.slug);
                syncUrl({ category: c.slug });
              }}
            >
              {c.name} <span className="chip__count">{counts.get(c.slug) ?? 0}</span>
            </button>
          ))}
        </div>
      </form>

      <div className="catalog-status">
        <p role="status" aria-live="polite">
          {results.length === 1 ? "1 product" : `${results.length} products`}
          {activeCategory ? ` in ${activeCategory.name}` : ""}
          {deferredQuery.trim() ? ` matching “${deferredQuery.trim()}”` : ""}
        </p>
        {hasFilters && (
          <button type="button" className="btn btn--link" onClick={clearAll}>
            Clear search and filters
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <ul className="grid grid--3" style={{ listStyle: "none" }}>
          {results.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} isSample={isSample} headingLevel={2} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <Icon name="search" size={28} />
          <h2 style={{ fontSize: "var(--step-2)" }}>No products match your search</h2>
          <p>
            Try different keywords or another category. If you can&apos;t find what you need, MedihubX may still be able to source it — send
            us an inquiry.
          </p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            {hasFilters && (
              <button type="button" className="btn" onClick={clearAll}>
                Clear search and filters
              </button>
            )}
            <Link
              href={`/contact?type=${activeCategory ? productInquiryType(activeCategory.slug) : "general"}${query.trim() ? `&interest=${encodeURIComponent(query.trim())}` : activeCategory ? `&interest=${encodeURIComponent(activeCategory.name)}` : ""}`}
              className="btn btn--primary"
            >
              Ask MedihubX to source it
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
