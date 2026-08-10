"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/data/site";
import { media } from "@/data/media";
import { Button } from "@/components/ui/button";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-navy-deep">
      <div className="absolute inset-0">
        <video
          className="ken-burns absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={media.heroPoster}
          aria-hidden
        >
          <source src={media.heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/88 via-navy-deep/55 to-navy-deep/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-navy-deep/30" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-4">
            <Image
              src="/logo.png"
              alt=""
              width={96}
              height={66}
              className="h-14 w-auto brightness-0 invert md:h-16"
              priority
            />
            <div>
              <p className="font-[family-name:var(--font-display)] text-5xl font-semibold leading-none tracking-[0.1em] text-paper md:text-7xl lg:text-8xl">
                {site.name}
              </p>
              <p className="mt-2 text-sm font-medium tracking-[0.08em] text-paper/70 md:text-base">
                {site.expansion}
              </p>
            </div>
          </div>

          <h1 className="mt-10 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-medium leading-[1.15] text-paper md:text-5xl">
            {site.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/75 md:text-lg">
            {site.supporting}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg">
              <Link href="/karya/">Lihat karya</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/hubungi/">Hubungi</Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-14 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-paper/45 md:flex"
        >
          <span className="h-px w-10 bg-gold" />
          Gulir untuk menjelajah
        </motion.div>
      </div>
    </section>
  );
}
