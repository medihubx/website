"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { getCatalogCategory } from "@/config/catalog";
import type { CatalogProduct } from "@/lib/types";
import { Icon } from "./Icon";
import { ProductCard } from "./ProductCard";

const PAGE_SIZE = 24;

const normalise = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");

/** "oladix 5" also finds "OLADIX-5": punctuation counts as a space. */
const toTerms = (s: string) => normalise(s).split(/[^a-z0-9.]+/).filter(Boolean);

function SearchField({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div className="field">
      <label htmlFor="catalog-search">{label}</label>
      <div className="catalog-search">
        <Icon name="search" />
        <input
          id="catalog-search"
          className="input"
          type="search"
          value={value}
          placeholder="Brand or composition"
          autoComplete="off"
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}

/** Search box, dosage-form filter and product grid for a list of products. */
export function ProductList({ products }: { products: CatalogProduct[] }) {
  const [query, setQuery] = useState("");
  return <Results products={products} query={query} onQuery={setQuery} label="Search in this category" />;
}

/**
 * Search across the whole catalog. `children` (the category list) shows until
 * someone searches; only then is the full product data downloaded.
 */
export function CatalogSearch({ total, children }: { total: number; children: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<CatalogProduct[] | null>(null);
  const [failed, setFailed] = useState(false);
  const active = toTerms(query).length > 0;

  useEffect(() => {
    if (!active || products) return;
    let cancelled = false;
    import("@/data/catalog/products.json")
      .then((m) => {
        if (!cancelled) setProducts(m.default as CatalogProduct[]);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [active, products]);

  return (
    <Results
      products={products ?? []}
      query={query}
      onQuery={setQuery}
      label={`Search all ${total.toLocaleString("en-IN")} products`}
      showCategory
      // Results stays mounted either way, so the search box keeps focus while the data loads.
      placeholder={
        active && products ? undefined : (
          <>
            <p className="catalog-status" role="status">
              {active && (failed ? "Search could not be loaded. Refresh the page, or choose a category below." : "Searching…")}
            </p>
            {children}
          </>
        )
      }
    />
  );
}

interface ResultsProps {
  products: CatalogProduct[];
  query: string;
  onQuery: (query: string) => void;
  label: string;
  showCategory?: boolean;
  /** Shown instead of results, e.g. before a search starts. */
  placeholder?: React.ReactNode;
}

function Results({ products, query, onQuery, label, showCategory, placeholder }: ResultsProps) {
  const deferredQuery = useDeferredValue(query);
  const [form, setForm] = useState("");
  // The "show more" count belongs to one search; a new search or filter starts from the first page.
  const [more, setMore] = useState({ key: "", pages: 1 });

  const index = useMemo(
    () => products.map((p) => ({ p, words: ` ${toTerms(`${p.name} ${p.composition} ${p.company} ${p.form}`).join(" ")}` })),
    [products],
  );
  const terms = toTerms(deferredQuery);
  const matches = index.filter((e) => terms.every((t) => e.words.includes(` ${t}`))).map((e) => e.p);

  const forms = [...new Set(products.map((p) => p.form))].sort();
  const results = form ? matches.filter((p) => p.form === form) : matches;

  const key = `${form}|${terms.join(" ")}`;
  const pages = more.key === key ? more.pages : 1;
  const shown = results.slice(0, pages * PAGE_SIZE);

  const clear = () => {
    setForm("");
    onQuery("");
  };

  return (
    <div className="catalog">
      <form className="catalog-toolbar" role="search" onSubmit={(e) => e.preventDefault()}>
        <SearchField value={query} onChange={onQuery} label={label} />
        {!placeholder && forms.length > 1 && (
          <div className="field">
            <label htmlFor="catalog-form">Type</label>
            <select id="catalog-form" className="select" value={form} onChange={(e) => setForm(e.target.value)}>
              <option value="">All types</option>
              {forms.map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </div>
        )}
      </form>

      {placeholder ?? (
        <>
          <div className="catalog-status">
            <p role="status">
              {results.length === 0
                ? "No products found"
                : results.length === 1
                  ? "1 product"
                  : `Showing ${shown.length} of ${results.length.toLocaleString("en-IN")} products`}
            </p>
            {(form || query.trim()) && (
              <button type="button" className="btn btn--link" onClick={clear}>
                Clear search and filters
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <ul className="catalog-grid">
              {shown.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} categoryName={showCategory ? getCatalogCategory(p.category)?.name : undefined} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <Icon name="search" size={28} />
              <h2 style={{ fontSize: "var(--step-2)" }}>No products match your search</h2>
              <p>Try another spelling or the composition name. If it isn&apos;t listed, MedihubX may still be able to source it.</p>
              <Link
                href={`/contact?type=pharmaceutical-supply${query.trim() ? `&interest=${encodeURIComponent(query.trim().slice(0, 200))}` : ""}`}
                className="btn btn--primary"
              >
                Ask MedihubX to source it
              </Link>
            </div>
          )}

          {shown.length < results.length && (
            <div className="catalog-more">
              <button type="button" className="btn" onClick={() => setMore({ key, pages: pages + 1 })}>
                Show more products
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
