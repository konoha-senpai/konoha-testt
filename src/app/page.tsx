import Image from "next/image";
import { ArticleCard } from "@/components/ArticleCard";
import { getAllArticlesMeta } from "@/lib/articles";
import { getSiteSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const site = await getSiteSettings();
  const articles = await getAllArticlesMeta();
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles.filter((a) => a.slug !== featured?.slug);
  const isRemoteLogo = site.logo.startsWith("http");

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>
              Berita Harian <span>AlfaGaming</span> &amp; Alpha Gaming
            </h1>
            <p className="hero-lead">
              Portal resmi alfagaming.web.id — update Mobile Legends, esports,
              promo, dan komunitas gaming Indonesia. Dioptimalkan untuk SEO
              keyword <strong>alfagaming</strong> dan{" "}
              <strong>alpha gaming</strong>.
            </p>
            <div className="hero-cta">
              <a
                href={site.links.join}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Daftar Sekarang
              </a>
              <a
                href={site.links.explore}
                className="btn btn-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Jelajahi Platform
              </a>
            </div>
          </div>
          <div className="hero-visual">
            {site.heroImage ? (
              <Image
                src={site.heroImage}
                alt="AlfaGaming hero"
                width={560}
                height={320}
                className="hero-image"
                unoptimized
              />
            ) : (
              <Image
                src={site.logo}
                alt="AlfaGaming logo"
                width={280}
                height={280}
                className="hero-logo"
                priority
                unoptimized={isRemoteLogo}
              />
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="seo-banner">
            <p>
              <strong>alfagaming.web.id</strong> adalah portal berita Mobile
              Legends &amp; gaming Indonesia. Kami mempublikasikan artikel
              harian untuk kata kunci <strong>alfagaming</strong>,{" "}
              <strong>alpha gaming</strong>, <strong>alfa gaming</strong>, dan
              topik komunitas pemain — agar Anda menemukan informasi terpercaya
              setiap hari di hasil pencarian Google.
            </p>
          </div>

          {featured && (
            <>
              <h2 className="section-title">Berita Utama</h2>
              <div className="article-grid" style={{ marginBottom: "2rem" }}>
                <ArticleCard article={featured} featured />
              </div>
            </>
          )}

          <h2 className="section-title">Berita Terbaru</h2>
          <div className="article-grid">
            {rest.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>

          {articles.length === 0 && (
            <p style={{ color: "var(--text-muted)" }}>
              Belum ada artikel. Buka{" "}
              <a href="/admin">Panel Kontrol</a> untuk menambah berita.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
