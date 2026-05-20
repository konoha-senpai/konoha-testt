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
    name: site.name,
    alternateName: [SEO_BRAND_ALT, "alfagaming", "alfagaminghub", "Alfa Gaming Hub"],
    url: site.siteUrl,
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
    },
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
    name: site.name,
    alternateName: ["alfagaminghub", "alfagaming", "alfa gaming hub"],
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
    name: site.name,
    alternateName: ["AlfaGaming", "alfagaminghub", "alfagaming"],
    url: site.siteUrl,
    logo: logoUrl,
    description:
      "Brand resmi portal berita alfagaming dan alfagaminghub untuk komunitas gaming Indonesia.",
  };

  const hubPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site.siteUrl}${SEO_HUB_PATH}`,
    name: "AlfaGaming Hub — Portal Alfagaming & Alfagaminghub",
    url: `${site.siteUrl}${SEO_HUB_PATH}`,
    description:
      "Halaman utama informasi AlfaGaming Hub, portal resmi berita alfagaming dan alfagaminghub Indonesia.",
    isPartOf: { "@id": `${site.siteUrl}/#website` },
    about: { "@id": `${site.siteUrl}/#organization` },
    inLanguage: "id-ID",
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
    </>
  );
}
