import Link from "next/link";
import Image from "next/image";
import { getSiteSettings } from "@/lib/site";

const NAV = [
  { href: "/berita", label: "Berita" },
  { href: "/promo", label: "Promo" },
  { href: "/panduan", label: "Panduan" },
  { href: "/komunitas", label: "Komunitas" },
  { href: "/about", label: "About" },
] as const;

export async function Header() {
  const { links, logo, brand, social } = await getSiteSettings();
  const isRemoteLogo = logo.startsWith("http");

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          <Image
            src={logo}
            alt={`${brand.displayName} logo`}
            width={44}
            height={44}
            className="logo-img"
            priority
            unoptimized={isRemoteLogo}
          />
          <span className="logo-text">
            <strong>{brand.displayName}</strong>
            <small>{brand.tagline}</small>
          </span>
        </Link>
        <nav className="nav-main" aria-label="Menu utama">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <nav className="nav-actions" aria-label="Aksi cepat">
          {social.telegram && (
            <a
              href={social.telegram}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              Telegram
            </a>
          )}
          <a
            href={links.explore}
            className="btn btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Main
          </a>
          <a
            href={links.join}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Daftar
          </a>
        </nav>
      </div>
    </header>
  );
}
