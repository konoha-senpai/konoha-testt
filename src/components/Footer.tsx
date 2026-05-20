import { getSiteSettings } from "@/lib/site";

export async function Footer() {
  const year = new Date().getFullYear();
  const site = await getSiteSettings();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong>{site.name}</strong> — {site.domain}
          <br />
          © {year} Redaksi AlfaGaming. Semua hak dilindungi.
        </div>
        <p className="footer-keywords">
          Portal berita harian <strong>alfagaming</strong> &amp;{" "}
          <strong>alpha gaming</strong> Indonesia — Mobile Legends, esports,
          promo, dan komunitas pemain. Keyword: alfagaming, alpha gaming, alfa
          gaming, berita alfagaming, portal alfagaming indonesia.
        </p>
      </div>
    </footer>
  );
}
