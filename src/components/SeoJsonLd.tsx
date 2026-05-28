import { getSiteSettings } from "@/lib/site";
import { SEO_BRAND_ALT, SEO_HUB_PATH } from "@/lib/seo";

export async function SeoJsonLd() {
  const site = await getSiteSettings();

  const logoUrl = site.logo.startsWith("http")
    ? site.logo
    : `${site.siteUrl}${site.logo}`;

  const organization = {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    "@id": `${site.siteUrl}/#organization`,
    name: site.brand.displayName,
    alternateName: [
      SEO_BRAND_ALT,
      "konohaslourtz",
      "konoha games",
      "tips trik mlbb",
      "berita esports indonesia",
    ],
    url: site.siteUrl,
    logo: { "@type": "ImageObject", url: logoUrl },
    description: site.seo.description,
    keywords: site.seo.keywords.join(", "),
    inLanguage: "id-ID",
    areaServed: { "@type": "Country", name: "Indonesia" },
    sameAs: [],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.siteUrl}/#website`,
    name: site.brand.displayName,
    alternateName: ["konohaslourtz", "konoha games", "portal berita game"],
    url: site.siteUrl,
    description: site.seo.description,
    publisher: { "@id": `${site.siteUrl}/#organization` },
    inLanguage: "id-ID",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.siteUrl}/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  const brand = {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: site.brand.displayName,
    alternateName: ["Konoha Games", "konoha", "konoha game online"],
    url: site.siteUrl,
    logo: logoUrl,
    description:
      "Brand resmi portal konoha games dan situs game online untuk komunitas gaming Indonesia.",
  };

  const hubPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site.siteUrl}${SEO_HUB_PATH}`,
    name: `${site.brand.displayName} — Portal Konoha Game Online`,
    url: `${site.siteUrl}${SEO_HUB_PATH}`,
    description:
      "Halaman portal resmi KONOHA — konoha games, berita game online, dan komunitas pemain Indonesia.",
    isPartOf: { "@id": `${site.siteUrl}/#website` },
    about: { "@id": `${site.siteUrl}/#organization` },
    inLanguage: "id-ID",
  };

  const videoGame = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: site.brand.displayName,
    applicationCategory: "GameApplication",
    operatingSystem: "Web",
    url: site.siteUrl,
    description: site.seo.description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(brand) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hubPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoGame) }}
      />
    </>
  );
}
