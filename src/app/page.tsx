"use client";

import Link from "next/link";
import { Hero } from "@/components/Hero";
import { WorkFilter } from "@/components/WorkFilter";
import { Reveal, ParallaxImage } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { approaches, expertise, site } from "@/data/site";
import { media } from "@/data/media";

const focusPanels = [
  {
    title: expertise[0].title,
    body: expertise[0].body,
    image: media.kebencanaan,
  },
  {
    title: expertise[1].title,
    body: expertise[1].body,
    image: media.agraria,
  },
  {
    title: expertise[2].title,
    body: expertise[2].body,
    image: media.keamanan,
  },
  {
    title: expertise[3].title,
    body: expertise[3].body,
    image: media.data,
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="relative overflow-hidden bg-paper">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:gap-16 md:px-8 md:py-28">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
              Tentang kami
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight text-navy md:text-5xl">
              Dari bukti lapangan dan data terbuka, menuju keputusan yang tenang.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate md:text-lg">
              {site.supporting}
            </p>
            <Button asChild className="mt-8" variant="default">
              <Link href="/tentang/">Pelajari DEHANKAM</Link>
            </Button>
          </Reveal>
          <Reveal delay={0.15}>
            <ParallaxImage
              src={media.about}
              alt="Peta dunia sebagai metafora kajian wilayah"
              className="aspect-[4/5] w-full"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-navy-deep text-paper">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Portofolio fokus
            </p>
            <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-semibold md:text-5xl">
              Empat domain. Satu standar evidence.
            </h2>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-2">
          {focusPanels.map((panel, i) => (
            <Reveal key={panel.title} delay={i * 0.06}>
              <article className="group relative min-h-[52vh] overflow-hidden border-t border-paper/10 md:border-l md:border-t-0 md:odd:border-l-0">
                <img
                  src={panel.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition duration-[1.2s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/50 to-navy-deep/20" />
                <div className="relative flex h-full min-h-[52vh] flex-col justify-end p-8 md:p-10">
                  <h3 className="font-[family-name:var(--font-display)] text-3xl font-semibold">
                    {panel.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/75">
                    {panel.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
              Karya
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold text-navy md:text-5xl">
              Portofolio terpilih
            </h2>
            <p className="mt-4 max-w-2xl text-slate">
              Filter menurut tema. Karya internal ditampilkan tanpa tautan atau data sensitif.
            </p>
          </Reveal>
          <div className="mt-10">
            <WorkFilter compact />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={media.culture} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-navy-deep/82" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 md:px-8 md:py-32">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Pendekatan
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold text-paper md:text-5xl">
              Dari bukti ke keputusan
            </h2>
            <p className="mt-4 max-w-md text-paper/70">{site.tagline}</p>
            <Button asChild variant="gold" className="mt-8">
              <Link href="/pendekatan/">Lihat metode</Link>
            </Button>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion type="single" collapsible defaultValue="item-0" className="text-paper">
              {approaches.map((item, i) => (
                <AccordionItem
                  key={item.title}
                  value={`item-${i}`}
                  className="border-paper/15"
                >
                  <AccordionTrigger className="text-paper hover:text-gold">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-paper/70">{item.body}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <section className="relative min-h-[70vh] overflow-hidden">
        <img src={media.contact} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 to-navy-deep/40" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl items-end px-5 py-20 md:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Kolaborasi
            </p>
            <h2 className="mt-3 max-w-xl font-[family-name:var(--font-display)] text-4xl font-semibold text-paper md:text-6xl">
              Siap menyusun kajian berikutnya.
            </h2>
            <Button asChild variant="gold" size="lg" className="mt-8">
              <Link href="/hubungi/">Hubungi DEHANKAM</Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
