import type { Metadata } from "next";
import { WorkFilter } from "@/components/WorkFilter";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Karya",
  description: `Portofolio kajian dan artefak digital ${site.name}.`,
};

export default function KaryaPage() {
  return (
    <div className="bg-paper">
      <div className="atmosphere border-b border-navy/10">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
            Portofolio
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold text-navy md:text-5xl">
            Karya
          </h1>
          <p className="mt-4 max-w-2xl text-slate">
            Filter per tema. Karya publik menyertakan tautan demo atau repositori jika aman
            ditampilkan. Karya internal hanya judul dan ringkasan non-sensitif.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <WorkFilter />
      </div>
    </div>
  );
}
