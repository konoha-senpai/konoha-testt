import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
};

export function LegalPage({ title, children }: Props) {
  return (
    <section className="section legal-page">
      <div className="container">
        <Link href="/" className="back-link">
          ← Beranda
        </Link>
        <h1 className="legal-title">{title}</h1>
        <div className="prose legal-prose">{children}</div>
      </div>
    </section>
  );
}
