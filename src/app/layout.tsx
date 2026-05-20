import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { getSiteSettings } from "@/lib/site";
import "./globals.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  const ogImage = site.seo.ogImage;

  return {
    metadataBase: new URL(site.siteUrl),
    title: {
      default: site.seo.siteTitle,
      template: `%s | ${site.name}`,
    },
    description: site.seo.description,
    keywords: site.seo.keywords,
    applicationName: site.name,
    authors: [{ name: site.author, url: site.siteUrl }],
    creator: site.author,
    publisher: site.name,
    category: "gaming",
    formatDetection: { email: false, address: false, telephone: false },
    icons: {
      icon: site.favicon,
      apple: "/apple-icon.png",
    },
    openGraph: {
      type: "website",
      locale: site.locale,
      url: site.siteUrl,
      siteName: site.name,
      title: site.seo.siteTitle,
      description: site.seo.description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${site.name} — alfagaming & alfagaminghub Indonesia`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: site.seo.siteTitle,
      description: site.seo.description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: site.siteUrl,
      languages: { "id-ID": site.siteUrl },
    },
    other: {
      "geo.region": "ID",
      "content-language": "id",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="alternate" hrefLang="id" href="https://alfagaming.web.id" />
        <link rel="alternate" hrefLang="x-default" href="https://alfagaming.web.id" />
      </head>
      <body>
        <SeoJsonLd />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
