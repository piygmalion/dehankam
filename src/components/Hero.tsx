import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section className="atmosphere relative min-h-[calc(100vh-4.25rem)] overflow-hidden">
      <div className="topo-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid min-h-[calc(100vh-4.25rem)] max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.15fr_0.85fr] md:px-8 md:py-20">
        <div>
          <div className="reveal flex items-center gap-4">
            <Image
              src="/logo.png"
              alt=""
              width={88}
              height={60}
              className="h-14 w-auto md:h-16"
              priority
            />
            <div>
              <p className="font-[family-name:var(--font-display)] text-5xl font-semibold leading-none tracking-[0.08em] text-navy md:text-6xl lg:text-7xl">
                {site.name}
              </p>
              <p className="mt-2 text-sm font-medium tracking-wide text-slate md:text-base">
                {site.expansion}
              </p>
            </div>
          </div>

          <h1 className="reveal reveal-delay-1 mt-10 max-w-xl font-[family-name:var(--font-display)] text-3xl font-medium leading-tight text-navy md:text-4xl lg:text-[2.75rem]">
            {site.tagline}
          </h1>
          <p className="reveal reveal-delay-2 mt-5 max-w-lg text-base leading-relaxed text-slate md:text-lg">
            {site.supporting}
          </p>

          <div className="reveal reveal-delay-3 mt-9 flex flex-wrap gap-3">
            <Link
              href="/karya/"
              className="rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-paper transition hover:bg-navy-deep"
            >
              Lihat karya
            </Link>
            <Link
              href="/hubungi/"
              className="rounded-sm border border-navy/25 bg-paper/50 px-5 py-3 text-sm font-semibold text-navy transition hover:border-gold hover:text-gold-deep"
            >
              Hubungi
            </Link>
          </div>
        </div>

        <div className="relative hidden min-h-[320px] md:block" aria-hidden>
          <div className="hero-orb absolute inset-6 rounded-[2rem] border border-navy/10 bg-gradient-to-br from-navy via-navy-deep to-[#24324a] shadow-[0_30px_80px_rgba(15,22,36,0.28)]" />
          <div className="absolute inset-10 overflow-hidden rounded-[1.5rem]">
            <div className="absolute inset-0 opacity-40 [background:radial-gradient(circle_at_30%_20%,rgba(205,161,72,0.45),transparent_45%),repeating-linear-gradient(115deg,transparent_0_14px,rgba(255,255,255,0.05)_14px_15px)]" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="font-[family-name:var(--font-display)] text-2xl font-medium text-paper/95">
                Peta · Data · Briefing
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-paper/65">
                Visual kajian: wilayah, sinyal, dan keputusan — disusun untuk dibaca dengan tenang.
              </p>
              <div className="mt-5 h-px w-24 bg-gold" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
