import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { buildPageTitle } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  const meta = site.web.pageMeta.about;
  return {
    title: buildPageTitle(meta.title),
    description: meta.description,
    keywords: [...site.seo.keywords, ...meta.keywords],
    alternates: { canonical: `${site.siteUrl}/about` },
  };
}

export default async function AboutPage() {
  const site = await getSiteSettings();

  return (
    <LegalPage title="About KonohaSlourtz">
      <p>
        {site.web.pageContent.aboutIntro} <strong>{site.brand.displayName}</strong>{" "}
        ({site.domain}) adalah portal berita game dan esports yang fokus pada
        konten orisinal, transparan, dan ramah komunitas.
      </p>
      <h2>Misi Kami</h2>
      <ul>
        <li>Menyajikan berita dan panduan gaming yang akurat & mudah dipahami</li>
        <li>Membangun komunitas aktif lewat Telegram dan konten harian</li>
        <li>Menerapkan standar E-E-A-T (Experience, Expertise, Authoritativeness, Trust)</li>
      </ul>
      <h2>Pemisahan Domain</h2>
      <p>
        Domain utama <strong>{site.domain}</strong> dioptimalkan untuk berita,
        panduan, dan SEO jangka panjang. Subdomain{" "}
        <strong>{site.slotUrl.replace("https://", "")}</strong> digunakan untuk
        akses platform game dan di-set <em>noindex</em> agar tidak mengganggu
        kredibilitas konten editorial.
      </p>
      <h2>Redaksi</h2>
      <p>
        Konten dipublikasikan oleh <strong>{site.author}</strong>. Untuk kerja
        sama media, koreksi fakta, atau pertanyaan legal, kunjungi halaman{" "}
        <a href="/contact">Contact</a>.
      </p>
    </LegalPage>
  );
}
