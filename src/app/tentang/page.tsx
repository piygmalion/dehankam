import type { Metadata } from "next";
import { expertise, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Tentang",
  description: `Profil ${site.name}: misi, pendekatan, dan area keahlian.`,
};

export default function TentangPage() {
  return (
    <div className="atmosphere">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
          Tentang
        </p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-semibold text-navy md:text-5xl">
          {site.name}
        </h1>
        <p className="mt-3 text-lg text-slate">{site.expansion}</p>

        <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1fr]">
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-navy">
              Misi
            </h2>
            <p className="mt-4 leading-relaxed text-slate">
              Menyediakan kajian keamanan terapan yang dapat dipakai lembaga dan publik:
              memetakan risiko, menyusun evidence yang dapat diaudit, dan menyampaikan
              temuan dalam bentuk briefing serta artefak digital yang jelas.
            </p>
          </section>
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-navy">
              Pendekatan
            </h2>
            <p className="mt-4 leading-relaxed text-slate">
              Karya DEHANKAM menggabungkan riset, data intelligence, pemetaan spasial, dan
              briefing kebijakan. Klaim disusun dari sumber yang dapat dilacak; materi
              publik dipisahkan dari lampiran internal yang sensitif.
            </p>
          </section>
        </div>

        <section className="mt-16 border-t border-navy/10 pt-14">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-navy">
            Area keahlian
          </h2>
          <p className="mt-3 max-w-2xl text-slate">
            Diturunkan dari portofolio yang telah dikerjakan — bukan klaim generik.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {expertise.map((item) => (
              <article key={item.title} className="border-t border-navy/15 pt-5">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{item.body}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
