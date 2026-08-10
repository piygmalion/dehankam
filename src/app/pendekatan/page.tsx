"use client";

import { Reveal, ParallaxImage } from "@/components/motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { approaches } from "@/data/site";
import { media } from "@/data/media";

export default function PendekatanPage() {
  return (
    <>
      <section className="relative min-h-[55vh] overflow-hidden bg-navy-deep">
        <img
          src={media.culture}
          alt=""
          className="ken-burns absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/60 to-navy-deep/30" />
        <div className="relative mx-auto flex min-h-[55vh] max-w-7xl items-end px-5 pb-14 pt-32 md:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Metode
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl font-semibold text-paper md:text-7xl">
              Pendekatan
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-paper/70">
              Empat langkah berulang: dari sumber ke sinyal, dari peta ke keputusan.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.1fr] md:px-8 md:py-28">
          <Reveal>
            <ParallaxImage
              src={media.keamanan}
              alt="Lanskap institusional sebagai metafora briefing kebijakan"
              className="aspect-[3/4] w-full"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion type="single" collapsible defaultValue="item-0">
              {approaches.map((item, i) => (
                <AccordionItem key={item.title} value={`item-${i}`}>
                  <AccordionTrigger>
                    <span className="mr-3 text-gold">{String(i + 1).padStart(2, "0")}</span>
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent>{item.body}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>
    </>
  );
}
