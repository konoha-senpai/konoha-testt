import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { buildPageTitle } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  const meta = site.web.pageMeta.disclaimer;
  return {
    title: buildPageTitle(meta.title),
    description: meta.description,
    keywords: [...site.seo.keywords, ...meta.keywords],
    alternates: { canonical: `${site.siteUrl}/disclaimer` },
  };
}

export default async function DisclaimerPage() {
  const site = await getSiteSettings();

  return (
    <LegalPage title="Disclaimer">
      <p>
        {site.web.pageContent.disclaimerIntro} Informasi di{" "}
        <strong>{site.domain}</strong> disediakan untuk tujuan edukasi dan
        hiburan seputar gaming.
      </p>
      <h2>Akurasi Konten</h2>
      <p>
        Kami berupaya menjaga keakuratan berita dan panduan, namun meta game,
        patch, dan promo dapat berubah sewaktu-waktu. Selalu verifikasi di sumber
        resmi game atau platform mitra.
      </p>
      <h2>Link Pihak Ketiga</h2>
      <p>
        Situs ini dapat memuat link ke platform eksternal (termasuk subdomain
        game). KonohaSlourtz tidak bertanggung jawab atas kebijakan, konten, atau
        layanan di luar domain editorial kami.
      </p>
      <h2>Tanggung Jawab Pengguna</h2>
      <p>
        Bermainlah secara bertanggung jawab. Patuhi syarat layanan platform dan
        peraturan yang berlaku di wilayah Anda.
      </p>
    </LegalPage>
  );
}
