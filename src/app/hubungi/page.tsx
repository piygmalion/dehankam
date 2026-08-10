"use client";

import { Reveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { media } from "@/data/media";

export default function HubungiPage() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-navy-deep">
      <img
        src={media.contact}
        alt=""
        className="ken-burns absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/92 via-navy-deep/70 to-navy-deep/35" />
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl items-end px-5 pb-20 pt-32 md:px-8 md:pb-28">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Kontak
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl font-semibold text-paper md:text-7xl">
            Hubungi DEHANKAM
          </h1>
          <p className="mt-5 max-w-xl text-lg text-paper/70">
            Untuk diskusi kajian, briefing, atau pengembangan artefak analitik.
          </p>
          <Button asChild variant="gold" size="lg" className="mt-10">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
