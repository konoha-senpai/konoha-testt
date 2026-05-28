import Link from "next/link";
import Image from "next/image";
import { ArticleCard } from "@/components/ArticleCard";
import type { ArticleMeta } from "@/lib/articles";
import { getCategories } from "@/lib/articles";
import type { SiteSettings } from "@/lib/site";
import { SEO_HUB_PATH } from "@/lib/seo";

type Props = {
  site: SiteSettings;
  articles: ArticleMeta[];
  featured?: ArticleMeta;
  rest: ArticleMeta[];
};

export function HomePageContent({ site, articles, featured, rest }: Props) {
  const categories =
    site.web.sidebarCategories.length > 0
      ? site.web.sidebarCategories
      : getCategories(articles);
  const isRemoteLogo = site.logo.startsWith("http");
  const brandName = site.brand.displayName;
  const runningText =
    site.web.runningText.length > 0
      ? site.web.runningText
      : ["Tips Trik MLBB", "Patch Note", "Pro Player", "Esports ID"];
  const topKeywords =
    site.web.sidebarTopKeywords.length > 0
      ? site.web.sidebarTopKeywords
      : runningText;

  return (
    <>
      <div className="keyword-ticker" aria-hidden="true">
        <div className="keyword-ticker-track">
          {[...runningText, ...runningText].map((kw, i) => (
            <span key={`${kw}-${i}`}>
              <em>{kw}</em> ·
            </span>
          ))}
        </div>
      </div>

      <section className="hero">
        <div className="container hero-bento">
          <div className="hero-copy">
            <span className="hero-badge">✦ Street vibes · Gas pol · No toxic</span>
            <h1>
              {brandName.includes("KonohaSlourtz") ? (
                <>
                  {site.brand.heroTitle.split(/KonohaSlourtz/i)[0]}
                  <span>KonohaSlourtz</span>
                  {site.brand.heroTitle.split(/KonohaSlourtz/i)[1]}
                </>
              ) : (
                site.brand.heroTitle
              )}
            </h1>
            <p className="hero-lead">{site.brand.heroLead}</p>
            <div className="hero-cta">
              {site.social.telegram && (
                <a
                  href={site.social.telegram}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Gabung Komunitas
                </a>
              )}
              <a
                href={site.links.join}
                className="btn btn-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Daftar / Main
              </a>
              <Link href="/berita" className="btn btn-ghost">
                Baca Berita
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            {site.heroImage ? (
              <Image
                src={site.heroImage}
                alt={`${brandName} hero`}
                width={560}
                height={360}
                className="hero-image"
                unoptimized
              />
            ) : (
              <div className="desk-scene hype-scene" aria-hidden="true">
                <div className="desk-light" />
                <div className="hype-slash hype-slash-orange" />
                <div className="hype-slash hype-slash-teal" />
                <div className="hype-word">HYPE</div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="bento-grid">
            <Link href="/berita" className="bento-card">
              <div className="bento-icon">📰</div>
              <h3>Berita</h3>
              <p>Esports, patch note, dan update scene gaming ID.</p>
            </Link>
            <Link href="/panduan" className="bento-card">
              <div className="bento-icon">🎯</div>
              <h3>Panduan</h3>
              <p>Tips trik MLBB &amp; strategi pro player.</p>
            </Link>
            <Link href="/promo" className="bento-card">
              <div className="bento-icon">🔥</div>
              <h3>Promo</h3>
              <p>Bonus &amp; event — cek dulu biar aman.</p>
            </Link>
            <Link href={SEO_HUB_PATH} className="bento-card">
              <div className="bento-icon">💬</div>
              <h3>Komunitas</h3>
              <p>Telegram rame, sharing meta, zero gatekeep.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="seo-banner">
            <p>
              <strong>{site.domain}</strong> — {site.web.homeSeoBanner}{" "}
              <Link href="/about">Tentang kami →</Link>
            </p>
          </div>

          <div className="magazine-layout">
            <div>
              {featured && (
                <>
                  <h2 className="section-title">{site.web.spotlightTitle}</h2>
                  <div className="article-grid" style={{ marginBottom: "2rem" }}>
                    <ArticleCard article={featured} featured />
                  </div>
                </>
              )}

              <h2 className="section-title" id="fresh">{site.web.freshTitle}</h2>
              {rest.length > 0 ? (
                <div className="article-scroll">
                  {rest.map((article) => (
                    <ArticleCard key={article.slug} article={article} />
                  ))}
                </div>
              ) : (
                <p style={{ color: "var(--text-muted)" }}>
                  Belum ada artikel. Buka{" "}
                  <Link href="/admin">Panel Kontrol</Link> untuk publish konten
                  pertama.
                </p>
              )}
            </div>

            <aside className="sidebar-panel">
              <h3>{site.web.sidebarCategoryTitle}</h3>
              <div className="category-pills">
                {categories.map((cat) => (
                  <span key={cat} className="category-pill">
                    {cat}
                  </span>
                ))}
              </div>
              <h3>{site.web.sidebarTopKeywordTitle}</h3>
              <ul className="sidebar-list">
                {topKeywords.map((kw) => (
                  <li key={kw}>{kw}</li>
                ))}
              </ul>
              <div style={{ marginTop: "1.25rem", textAlign: "center" }}>
                <Image
                  src={site.logo}
                  alt={brandName}
                  width={80}
                  height={80}
                  unoptimized={isRemoteLogo}
                  style={{ borderRadius: 16, boxShadow: "var(--shadow-card)" }}
                />
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
