import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { getSiteSettings } from "@/lib/site";
import "./globals.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();

  return {
    metadataBase: new URL(site.siteUrl),
    title: {
      default: site.seo.siteTitle,
      template: `%s | ${site.name}`,
    },
    description: site.seo.description,
    keywords: site.seo.keywords,
    authors: [{ name: "Redaksi AlfaGaming" }],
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
      images: [{ url: site.seo.ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: site.seo.siteTitle,
      description: site.seo.description,
      images: [site.seo.ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    alternates: { canonical: site.siteUrl },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <SeoJsonLd />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
