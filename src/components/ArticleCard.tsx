import Link from "next/link";
import Image from "next/image";
import type { ArticleMeta } from "@/lib/articles";
import { formatDate } from "@/lib/articles";

type Props = {
  article: ArticleMeta;
  featured?: boolean;
};

export function ArticleCard({ article, featured }: Props) {
  return (
    <Link
      href={`/berita/${article.slug}`}
      className={`article-card ${featured ? "featured-card" : ""}`}
    >
      {article.cover && (
        <Image
          src={article.cover}
          alt={article.title}
          width={640}
          height={360}
          className="article-card-cover"
          unoptimized
        />
      )}
      <div className="article-card-body">
        <div className="article-card-meta">
          <span className="article-card-category">{article.category}</span>
          {" · "}
          {formatDate(article.date)}
        </div>
        <h3>{article.title}</h3>
        <p>{article.excerpt}</p>
        {article.tags.length > 0 && (
          <div className="article-card-tags">
            {article.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
