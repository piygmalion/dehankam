import Link from "next/link";
import { site } from "@/data/site";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[0.06em]">
            {site.name}
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/65">
            {site.expansion}. Kajian keamanan terapan — dari bukti ke keputusan.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Navigasi
            </p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-paper/75">
              <Link href="/tentang/" className="hover:text-paper">
                Tentang
              </Link>
              <Link href="/karya/" className="hover:text-paper">
                Karya
              </Link>
              <Link href="/pendekatan/" className="hover:text-paper">
                Pendekatan
              </Link>
              <Link href="/hubungi/" className="hover:text-paper">
                Hubungi
              </Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Kontak
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-block text-sm font-medium text-paper transition hover:text-gold"
            >
              {site.email}
            </a>
          </div>
        </div>
      </div>
      <Separator className="bg-paper/10" />
      <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-paper/40 md:px-8">
        © {new Date().getFullYear()} {site.legalName}. Materi publik tidak memuat data
        sensitif. Foto/video atmosferik dari Unsplash & Pexels.
      </p>
    </footer>
  );
}
