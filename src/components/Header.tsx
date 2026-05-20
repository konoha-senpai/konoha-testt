import Link from "next/link";
import Image from "next/image";
import { getSiteSettings } from "@/lib/site";

export async function Header() {
  const { links, name, logo } = await getSiteSettings();
  const isRemoteLogo = logo.startsWith("http");

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          <Image
            src={logo}
            alt={`${name} logo`}
            width={48}
            height={48}
            className="logo-img"
            priority
            unoptimized={isRemoteLogo}
          />
          <span className="logo-text">
            <strong>ALFA GAMING</strong>
            <small>Mobile Legends News Portal</small>
          </span>
        </Link>
        <nav className="nav-actions" aria-label="Navigasi utama">
          <a
            href={links.explore}
            className="btn btn-ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore
          </a>
          <a
            href={links.login}
            className="btn btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Login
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
