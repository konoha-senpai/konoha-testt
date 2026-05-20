import { getSiteSettings } from "@/lib/site";

export async function SeoJsonLd() {
  const site = await getSiteSettings();

  const logoUrl = site.logo.startsWith("http")
    ? site.logo
    : `${site.siteUrl}${site.logo}`;

  const org = {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: site.name,
    url: site.siteUrl,
    logo: logoUrl,
    description: site.seo.description,
    keywords: site.seo.keywords.join(", "),
    sameAs: [],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.siteUrl,
    description: site.seo.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${site.siteUrl}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
