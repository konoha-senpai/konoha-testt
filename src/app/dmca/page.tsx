import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { buildPageTitle } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  const meta = site.web.pageMeta.dmca;
  return {
    title: buildPageTitle(meta.title),
    description: meta.description,
    keywords: [...site.seo.keywords, ...meta.keywords],
    alternates: { canonical: `${site.siteUrl}/dmca` },
  };
}

export default async function DmcaPage() {
  const site = await getSiteSettings();

  return (
    <LegalPage title="DMCA / Hak Cipta">
      <p>
        {site.web.pageContent.dmcaIntro} Jika Anda yakin konten di {site.domain}{" "}
        melanggar hak cipta Anda, kirimkan pemberitahuan yang memuat informasi
        berikut:
      </p>
      <ul>
        <li>Identitas pemilik hak cipta atau perwakilan resmi</li>
        <li>URL konten yang diduga melanggar</li>
        <li>Bukti kepemilikan atau otorisasi</li>
        <li>Kontak email aktif untuk follow-up</li>
      </ul>
      <p>
        Kirim laporan ke:{" "}
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
      </p>
      <p>
        Kami akan meninjau laporan dalam waktu wajar dan mengambil tindakan yang
        sesuai, termasuk penghapusan atau koreksi konten jika valid.
      </p>
    </LegalPage>
  );
}
