import Image from "next/image";
import Link from "next/link";
import { getArticleCategory } from "@/config/categories";
import { formatDate } from "@/lib/seo";
import type { Article } from "@/lib/types";

export function ArticleCard({ article, isPlaceholder }: { article: Article; isPlaceholder: boolean }) {
  const category = getArticleCategory(article.category);
  return (
    <article className="card card--link card--media">
      {article.image && (
        <div className="card__media">
          <Image src={article.image.src} alt={article.image.alt} fill sizes="(min-width: 960px) 380px, (min-width: 640px) 50vw, 100vw" />
        </div>
      )}
      <div className="card__body">
        <div className="meta-row">
          {category && <span className="badge">{category.name}</span>}
          {isPlaceholder && <span className="badge badge--sample">Placeholder article</span>}
        </div>
        <h3>
          <Link href={`/insights/${article.slug}`} className="card__link">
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
      </div>
    </article>
  );
}
