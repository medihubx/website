import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Notice } from "@/components/Notice";
import { ProductImage } from "@/components/ProductImage";
import { ShareLinks } from "@/components/ShareLinks";
import { getArticleCategory } from "@/config/categories";
import { siteUrl } from "@/config/public-env";
import { siteConfig } from "@/config/site";
import { getArticleBySlug, getArticles } from "@/lib/content";
import { formatDate, pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  try {
    const { data } = await getArticles();
    return data.map((a) => ({ slug: a.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { data: article, source } = await getArticleBySlug(slug);
  if (!article) return { title: "Article not found", robots: { index: false } };
  return pageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    // Placeholder articles are layout demonstrations, not publishable content: keep them out of search.
    noIndex: source === "demo",
    ...(article.image ? { image: article.image } : {}),
  });
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const [{ data: article, source }, { data: all }] = await Promise.all([getArticleBySlug(slug), getArticles()]);
  if (!article) notFound();
  const related = [
    ...all.filter((a) => a.id !== article.id && a.category === article.category),
    ...all.filter((a) => a.id !== article.id && a.category !== article.category),
  ].slice(0, 3);

  const category = getArticleCategory(article.category);
  const isPlaceholder = source === "demo";
  const paragraphs = article.body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const url = `${siteUrl}/insights/${article.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    mainEntityOfPage: url,
    publisher: { "@type": "Organization", name: siteConfig.legalName || siteConfig.name },
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    ...(article.author ? { author: { "@type": "Person", name: article.author } } : {}),
    ...(article.image ? { image: article.image.src.startsWith("/") ? `${siteUrl}${article.image.src}` : article.image.src } : {}),
  };

  return (
    <>
      <div className="page-header" style={{ paddingBottom: "1.5rem" }}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Insights", href: "/insights" }, { label: article.title }]} />
        </div>
      </div>
      <article className="section section--tight">
        <div className="container stack-lg">
          <header className="article-header">
            <div className="meta-row">
              {category && <span className="badge">{category.name}</span>}
              {isPlaceholder && <span className="badge badge--sample">Placeholder article — not a MedihubX announcement</span>}
            </div>
            <h1>{article.title}</h1>
            <p className="lead">{article.excerpt}</p>
            {(article.publishedAt || article.author) && (
              <p className="small muted" style={{ marginTop: "1rem" }}>
                {article.author && <>By {article.author}</>}
                {article.author && article.publishedAt && " · "}
                {article.publishedAt && <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>}
              </p>
            )}
          </header>

          {article.image && (
            <div style={{ maxWidth: "52rem" }}>
              <ProductImage image={article.image} name={article.title} ratio="16 / 9" sizes="(min-width: 900px) 832px, 100vw" priority />
            </div>
          )}

          {isPlaceholder && (
            <div style={{ maxWidth: "42rem" }}>
              <Notice title="Placeholder content">This article is demonstration content for the layout and is not a statement by MedihubX.</Notice>
            </div>
          )}

          <div className="prose">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div style={{ maxWidth: "42rem" }}>
            <ShareLinks url={url} title={article.title} />
            <p style={{ marginTop: "2rem" }}>
              <Link href="/insights">
                <span aria-hidden="true">←</span> Back to Insights
              </Link>
            </p>
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </article>

      {related.length > 0 && (
        <section className="section section--alt" aria-labelledby="related-title">
          <div className="container">
            <div className="section-head">
              <h2 id="related-title" style={{ fontSize: "var(--step-3)" }}>
                Related insights
              </h2>
            </div>
            <ul className="grid grid--3" style={{ listStyle: "none" }}>
              {related.map((a) => (
                <li key={a.id}>
                  <ArticleCard article={a} isPlaceholder={isPlaceholder} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
