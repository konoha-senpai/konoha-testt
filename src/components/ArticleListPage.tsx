import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import type { ArticleMeta } from "@/lib/articles";

type Props = {
  title: string;
  description: string;
  articles: ArticleMeta[];
  emptyMessage?: string;
};

export function ArticleListPage({
  title,
  description,
  articles,
  emptyMessage = "Belum ada artikel di kategori ini.",
}: Props) {
  return (
    <section className="section">
      <div className="container">
        <Link href="/" className="back-link">
          ← Beranda
        </Link>
        <span className="hero-badge">KonohaSlourtz</span>
        <h1 className="page-heading">{title}</h1>
        <p className="hero-lead">{description}</p>

        {articles.length > 0 ? (
          <div className="article-grid" style={{ marginTop: "1.5rem" }}>
            {articles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        ) : (
          <p style={{ color: "var(--text-muted)" }}>{emptyMessage}</p>
        )}
      </div>
    </section>
  );
}
