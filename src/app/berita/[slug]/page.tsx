import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getArticleBySlug,
  getArticleSlugs,
  formatDate,
} from "@/lib/articles";
import { getSiteSettings } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  const site = await getSiteSettings();
  if (!article) return { title: "Artikel tidak ditemukan" };

  const url = `${site.siteUrl}/berita/${slug}`;
  const keywords = [
    "alfagaming",
    "alfagaminghub",
    "alpha gaming",
    "alfa gaming",
    "alfa gaming hub",
    ...article.tags,
  ];

  return {
    title: `${article.title} | Alfagaminghub & Alfagaming`,
    description: article.excerpt,
    keywords,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      url,
      tags: keywords,
      images: article.cover
        ? [{ url: article.cover }]
        : [{ url: site.seo.ogImage }],
    },
    alternates: { canonical: url },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  const site = await getSiteSettings();
  if (!article) notFound();

  const publisherLogo = site.logo.startsWith("http")
    ? site.logo
    : `${site.siteUrl}${site.logo}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    image: article.cover || publisherLogo,
    author: { "@type": "Organization", name: "Redaksi AlfaGaming" },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: publisherLogo },
    },
    keywords: ["alfagaming", "alfagaminghub", "alpha gaming", ...article.tags].join(", "),
    mainEntityOfPage: `${site.siteUrl}/berita/${slug}`,
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="article-header">
        <div className="container">
          <Link href="/" className="back-link">
            ← Kembali ke beranda
          </Link>
          {article.cover && (
            <Image
              src={article.cover}
              alt={article.title}
              width={1120}
              height={400}
              className="article-cover-hero"
              unoptimized
            />
          )}
          <div className="article-meta">
            <span className="article-card-category">{article.category}</span>
            {" · "}
            {formatDate(article.date)}
            {article.tags.length > 0 && <> · {article.tags.join(", ")}</>}
          </div>
          <h1>{article.title}</h1>
          <p style={{ color: "var(--text-muted)", margin: 0 }}>
            {article.excerpt}
          </p>
        </div>
      </header>
      <div
        className="container prose"
        dangerouslySetInnerHTML={{ __html: article.contentHtml }}
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container hero-cta">
          <a
            href={site.links.join}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Gabung AlfaGaming
          </a>
          <a
            href={site.links.login}
            className="btn btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Login
          </a>
        </div>
      </section>
    </article>
  );
}
