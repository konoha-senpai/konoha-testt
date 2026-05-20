import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/lib/site";
import { buildPageTitle, SEO_DEFAULT, SEO_HUB_PATH } from "@/lib/seo";
import { getAllArticlesMeta } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  const title = buildPageTitle("Portal Alfagaminghub & Alfagaming Resmi");
  const description =
    "AlfaGaming Hub (alfagaminghub) adalah portal berita resmi alfagaming Indonesia — Mobile Legends, esports, promo, dan komunitas alpha gaming terupdate setiap hari.";

  return {
    title,
    description,
    keywords: site.seo.keywords,
    alternates: {
      canonical: `${site.siteUrl}${SEO_HUB_PATH}`,
    },
    openGraph: {
      title,
      description,
      url: `${site.siteUrl}${SEO_HUB_PATH}`,
      siteName: site.name,
      type: "website",
      locale: site.locale,
      images: [{ url: site.seo.ogImage, alt: "AlfaGaming Hub — alfagaminghub" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [site.seo.ogImage],
    },
  };
}

export default async function AlfagamingHubPage() {
  const site = await getSiteSettings();
  const articles = await getAllArticlesMeta();
  const latest = articles.slice(0, 6);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: site.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "AlfaGaming Hub",
        item: `${site.siteUrl}${SEO_HUB_PATH}`,
      },
    ],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Apa itu alfagaminghub?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Alfagaminghub (AlfaGaming Hub) adalah portal berita dan komunitas resmi seputar alfagaming, alpha gaming, Mobile Legends, dan esports Indonesia di alfagaming.web.id.",
        },
      },
      {
        "@type": "Question",
        name: "Apa bedanya alfagaming dan alfagaminghub?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Alfagaming adalah keyword dan komunitas gaming yang sudah dikenal luas. Alfagaminghub adalah nama portal resmi yang mengkurasi berita harian, promo, dan informasi terpercaya untuk pemain Indonesia.",
        },
      },
      {
        "@type": "Question",
        name: "Di mana membaca berita alfagaming terbaru?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Kunjungi alfagaming.web.id atau halaman AlfaGaming Hub ini untuk artikel harian seputar alfagaming, alfagaminghub, dan gaming Indonesia.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <section className="hero">
        <div className="container">
          <Link href="/" className="back-link">
            ← Beranda
          </Link>
          <h1>
            <span>AlfaGaming Hub</span> — Portal Alfagaming &amp; Alfagaminghub
          </h1>
          <p className="hero-lead">
            Pusat informasi resmi untuk keyword <strong>alfagaming</strong> dan{" "}
            <strong>alfagaminghub</strong> di Indonesia. Kami mempublikasikan
            berita Mobile Legends, esports, promo, dan panduan komunitas setiap
            hari agar Anda selalu update.
          </p>
          <div className="hero-cta">
            <a href={site.links.join} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              Gabung Alfagaminghub
            </a>
            <Link href="/" className="btn btn-outline">
              Berita Terbaru
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="seo-banner">
            <p>
              <strong>{site.domain}</strong> dioptimalkan untuk pencarian{" "}
              <strong>alfagaming</strong>, <strong>alfagaminghub</strong>,{" "}
              <strong>alpha gaming</strong>, dan <strong>alfa gaming hub</strong>
              . {SEO_DEFAULT.description}
            </p>
          </div>

          <h2 className="section-title">Mengapa Alfagaminghub?</h2>
          <div className="prose" style={{ paddingTop: 0 }}>
            <p>
              Komunitas <strong>alfagaming</strong> terus berkembang di Indonesia.
              <strong> Alfagaminghub</strong> hadir sebagai portal kurasi berita
              terpercaya — bukan sekadar keyword, melainkan destinasi harian
              pemain Mobile Legends dan gaming esports.
            </p>
            <ul>
              <li>Berita alfagaming &amp; alfagaminghub update harian</li>
              <li>SEO terstruktur: meta, sitemap.xml, robots.txt, JSON-LD</li>
              <li>Konten Mobile Legends, MPL, promo, dan tutorial komunitas</li>
              <li>Akses cepat daftar, login, dan jelajahi platform resmi</li>
            </ul>
          </div>

          {latest.length > 0 && (
            <>
              <h2 className="section-title" style={{ marginTop: "2rem" }}>
                Berita Alfagaming Terbaru
              </h2>
              <div className="article-grid">
                {latest.map((a) => (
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
