"use client";

import { WorkFilter } from "@/components/WorkFilter";
import { Reveal } from "@/components/motion";
import { media } from "@/data/media";

export default function KaryaPage() {
  return (
    <>
      <section className="relative min-h-[55vh] overflow-hidden bg-navy-deep">
        <img
          src={media.data}
          alt=""
          className="ken-burns absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/55 to-navy-deep/25" />
        <div className="relative mx-auto flex min-h-[55vh] max-w-7xl items-end px-5 pb-14 pt-32 md:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Portofolio
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl font-semibold text-paper md:text-7xl">
              Karya
            </h1>
            <p className="mt-4 max-w-2xl text-paper/70">
              Filter per tema. Karya publik menyertakan tautan demo atau repositori jika aman
              ditampilkan.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <WorkFilter />
        </div>
      </section>
    </>
  );
}
