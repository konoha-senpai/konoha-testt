import Link from "next/link";
import { getSiteSettings } from "@/lib/site";

const LEGAL = [
  { href: "/about", label: "About" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/dmca", label: "DMCA" },
  { href: "/contact", label: "Contact" },
] as const;

export async function Footer() {
  const year = new Date().getFullYear();
  const site = await getSiteSettings();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong>{site.brand.displayName}</strong> — {site.domain}
          <br />
          {site.brand.tagline}
          <br />© {year} {site.author}. Semua hak dilindungi.
        </div>
        <nav className="footer-nav" aria-label="Legal">
          {LEGAL.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="footer-keywords">
          Tips trik MLBB, update patch note, panduan strategi pro player, berita
          esports Indonesia, build item terbaik, jadwal turnamen gaming —{" "}
          <strong>KonohaSlourtz</strong> hadir buat komunitas yang suka main
          serius tapi vibes tetap fun.
        </p>
      </div>
    </footer>
  );
}
