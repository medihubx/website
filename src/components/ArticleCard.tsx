import Link from "next/link";
import { getArticleCategory } from "@/config/categories";
import { formatDate } from "@/lib/seo";
import type { Article } from "@/lib/types";

export function ArticleCard({ article, isPlaceholder }: { article: Article; isPlaceholder: boolean }) {
  const category = getArticleCategory(article.category);
  return (
    <article className="card card--link">
      <div className="meta-row">
        {category && <span className="badge">{category.name}</span>}
        {isPlaceholder && <span className="badge badge--sample">Placeholder article</span>}
      </div>
      <h3>
        <Link href={`/media/${article.slug}`} className="card__link">
          {article.title}
        </Link>
      </h3>
      <p className="small">{article.excerpt}</p>
      {(article.publishedAt || article.author) && (
        <div className="card__footer">
          {article.publishedAt && <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>}
          {article.author && <span>{article.author}</span>}
        </div>
      )}
    </article>
  );
}
