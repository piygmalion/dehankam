"use client";

import { Reveal, ParallaxImage } from "@/components/motion";
import { expertise, site } from "@/data/site";
import { media } from "@/data/media";
import { Separator } from "@/components/ui/separator";

export default function TentangPage() {
  return (
    <>
      <section className="relative min-h-[70vh] overflow-hidden bg-navy-deep">
        <img
          src={media.about}
          alt=""
          className="ken-burns absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/50 to-navy-deep/30" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl items-end px-5 pb-16 pt-32 md:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Tentang
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl font-semibold text-paper md:text-7xl">
              {site.name}
            </h1>
            <p className="mt-3 text-lg text-paper/70">{site.expansion}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
          <Reveal>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-navy">
              Misi
            </h2>
            <p className="mt-4 leading-relaxed text-slate">
              Menyediakan kajian keamanan terapan yang dapat dipakai lembaga dan publik:
              memetakan risiko, menyusun evidence yang dapat diaudit, dan menyampaikan
              temuan dalam bentuk briefing serta artefak digital yang jelas.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-navy">
              Pendekatan
            </h2>
            <p className="mt-4 leading-relaxed text-slate">
              Karya DEHANKAM menggabungkan riset, data intelligence, pemetaan spasial, dan
              briefing kebijakan. Klaim disusun dari sumber yang dapat dilacak; materi
              publik dipisahkan dari lampiran internal yang sensitif.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist/50">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
          <Reveal>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-navy md:text-4xl">
              Area keahlian
            </h2>
            <p className="mt-3 max-w-2xl text-slate">
              Diturunkan dari portofolio yang telah dikerjakan — bukan klaim generik.
            </p>
          </Reveal>
          <Separator className="my-10" />
          <div className="grid gap-10 md:grid-cols-2">
            {expertise.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <article>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 pb-24 pt-4 md:px-8">
          <ParallaxImage
            src={media.mapDetail}
            alt="Pemandangan kota sebagai konteks kajian wilayah"
            className="aspect-[21/9] w-full"
          />
        </div>
      </section>
    </>
  );
}
