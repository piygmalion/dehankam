import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-navy/10 bg-navy text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[0.06em]">
            {site.name}
          </p>
          <p className="mt-2 max-w-md text-sm text-paper/75">{site.expansion}</p>
        </div>
        <div className="text-sm">
          <p className="text-paper/60">Hubungi</p>
          <a
            className="mt-1 inline-block font-medium text-gold transition hover:text-paper"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>
          <div className="mt-4 flex gap-4 text-paper/70">
            <Link href="/karya/" className="hover:text-paper">
              Karya
            </Link>
            <Link href="/tentang/" className="hover:text-paper">
              Tentang
            </Link>
            <Link href="/pendekatan/" className="hover:text-paper">
              Pendekatan
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-paper/45 md:px-8">
          © {new Date().getFullYear()} {site.legalName}. Materi publik tidak memuat data
          sensitif atau dokumen internal.
        </p>
      </div>
    </footer>
  );
}
