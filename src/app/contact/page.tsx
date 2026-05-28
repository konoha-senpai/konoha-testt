import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { buildPageTitle } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  const meta = site.web.pageMeta.contact;
  return {
    title: buildPageTitle(meta.title),
    description: meta.description,
    keywords: [...site.seo.keywords, ...meta.keywords],
    alternates: { canonical: `${site.siteUrl}/contact` },
  };
}

export default async function ContactPage() {
  const site = await getSiteSettings();

  return (
    <LegalPage title="Contact">
      <p>
        {site.web.pageContent.contactIntro} Hubungi tim{" "}
        <strong>{site.brand.displayName}</strong> melalui kanal resmi berikut:
      </p>
      <ul>
        <li>
          Email: <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
        </li>
        {site.social.telegram && (
          <li>
            Telegram:{" "}
            <a href={site.social.telegram} target="_blank" rel="noopener noreferrer">
              Gabung komunitas
            </a>
          </li>
        )}
        <li>
          Website: <a href={site.siteUrl}>{site.domain}</a>
        </li>
      </ul>
      <p>
        Untuk akses platform game, gunakan subdomain resmi:{" "}
        <a href={site.slotUrl} target="_blank" rel="noopener noreferrer">
          {site.slotUrl.replace("https://", "")}
        </a>
      </p>
    </LegalPage>
  );
}
