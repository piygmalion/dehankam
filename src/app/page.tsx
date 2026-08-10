import Link from "next/link";
import { Hero } from "@/components/Hero";
import { WorkFilter } from "@/components/WorkFilter";
import { approaches, expertise, site } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="border-t border-navy/10 bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
            Fokus
          </p>
          <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-semibold text-navy md:text-4xl">
            Area keahlian yang tumbuh dari karya nyata
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {expertise.map((item) => (
              <div key={item.title} className="border-l-2 border-gold/70 pl-5">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{item.body}</p>
              </div>
            ))}
          </div>
          <Link
            href="/tentang/"
            className="mt-10 inline-flex text-sm font-semibold text-navy underline decoration-gold/70 underline-offset-4"
          >
            Baca tentang DEHANKAM
          </Link>
        </div>
      </section>

      <section className="border-t border-navy/10 bg-mist/40">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
            Portofolio
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-navy md:text-4xl">
            Karya terpilih
          </h2>
          <p className="mt-3 max-w-2xl text-slate">
            Filter menurut tema. Karya internal ditampilkan tanpa tautan atau data sensitif.
          </p>
          <div className="mt-10">
            <WorkFilter compact />
          </div>
        </div>
      </section>

      <section className="border-t border-navy/10 bg-navy text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1fr] md:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Pendekatan
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold md:text-4xl">
              Dari bukti ke keputusan
            </h2>
            <p className="mt-4 max-w-md text-paper/70">{site.tagline}</p>
            <Link
              href="/pendekatan/"
              className="mt-8 inline-flex rounded-sm bg-gold px-4 py-2.5 text-sm font-semibold text-navy-deep transition hover:bg-paper"
            >
              Lihat metode
            </Link>
          </div>
          <ol className="space-y-5">
            {approaches.map((item, i) => (
              <li key={item.title} className="border-b border-paper/10 pb-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-gold">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
