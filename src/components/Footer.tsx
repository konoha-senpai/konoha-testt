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
          <strong>AlfaGaming Hub</strong> — portal berita{" "}
          <strong>alfagaming</strong> &amp; <strong>alfagaminghub</strong>{" "}
          Indonesia. Mobile Legends, esports, promo, komunitas alpha gaming.
          Keyword: alfagaming, alfagaminghub, alfa gaming hub, portal alfagaminghub.
        </p>
      </div>
    </footer>
  );
}
