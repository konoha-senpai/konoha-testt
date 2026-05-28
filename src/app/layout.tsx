import { Plus_Jakarta_Sans } from "next/font/google";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ThemeStyle } from "@/components/ThemeStyle";
import { getSiteSettings } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  const ogImage = site.seo.ogImage;

  return {
    metadataBase: new URL(site.siteUrl),
    title: {
      default: site.seo.siteTitle,
      template: `%s | ${site.brand.displayName}`,
    },
    description: site.seo.description,
    keywords: site.seo.keywords,
    applicationName: site.brand.displayName,
    authors: [{ name: site.author, url: site.siteUrl }],
    creator: site.author,
    publisher: site.brand.displayName,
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
      siteName: site.brand.displayName,
      title: site.seo.siteTitle,
      description: site.seo.description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${site.brand.displayName} — konoha game online Indonesia`,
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = await getSiteSettings();

  return (
    <html lang="id" className={jakarta.variable}>
      <head>
        <link rel="alternate" hrefLang="id" href={site.siteUrl} />
        <link rel="alternate" hrefLang="x-default" href={site.siteUrl} />
        <ThemeStyle theme={site.theme} />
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
