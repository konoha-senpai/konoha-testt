import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { getAllArticlesMeta } from "@/lib/articles";
import { buildPageTitle } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  const meta = site.web.pageMeta.komunitas;
  return {
    title: buildPageTitle(meta.title),
    description: meta.description,
    keywords: [...site.seo.keywords, ...meta.keywords],
    alternates: { canonical: `${site.siteUrl}/komunitas` },
  };
}

export default async function KomunitasPage() {
  const site = await getSiteSettings();
  const articles = (await getAllArticlesMeta()).slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="container">
          <Link href="/" className="back-link">
            ← Beranda
          </Link>
          <span className="hero-badge">Komunitas · Gas bareng</span>
          <h1><span>{site.web.pageMeta.komunitas.title}</span></h1>
          <p className="hero-lead">{site.web.pageContent.komunitasIntro}</p>
          <div className="hero-cta">
            {site.social.telegram && (
              <a
                href={site.social.telegram}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Gabung Telegram
              </a>
            )}
            <a
              href={site.links.join}
              className="btn btn-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Daftar di Platform
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="bento-grid">
            <div className="bento-card" style={{ cursor: "default" }}>
              <div className="bento-icon">💬</div>
              <h3>Telegram Group</h3>
              <p>Update cepat, diskusi meta, dan info turnamen langsung di chat.</p>
            </div>
            <div className="bento-card" style={{ cursor: "default" }}>
              <div className="bento-icon">🎯</div>
              <h3>Tips Pro Player</h3>
              <p>Sharing build, draft, dan strategi dari komunitas aktif.</p>
            </div>
            <div className="bento-card" style={{ cursor: "default" }}>
              <div className="bento-icon">🏆</div>
              <h3>Esports & MPL</h3>
              <p>Rangkuman berita turnamen dan jadwal gaming Indonesia.</p>
            </div>
            <a
              href={site.slotUrl}
              className="bento-card"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="bento-icon">🎮</div>
              <h3>Main Game</h3>
              <p>Akses platform di subdomain resmi (noindex, terpisah dari berita).</p>
            </a>
          </div>

          {articles.length > 0 && (
            <>
              <h2 className="section-title" style={{ marginTop: "2rem" }}>
                Sorotan Komunitas
              </h2>
              <div className="article-grid">
                {articles.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
