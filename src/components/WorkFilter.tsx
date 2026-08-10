"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { themes, works, type WorkTheme } from "@/data/site";
import { workImages } from "@/data/media";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
export function WorkFilter({ compact = false }: { compact?: boolean }) {
  const [theme, setTheme] = useState<WorkTheme | "semua">("semua");

  const filtered = useMemo(
    () => (theme === "semua" ? works : works.filter((w) => w.theme === theme)),
    [theme],
  );

  const list = compact ? filtered.slice(0, 6) : filtered;

  return (
    <Tabs
      value={theme}
      onValueChange={(v) => setTheme(v as WorkTheme | "semua")}
      className="w-full"
    >
      <TabsList aria-label="Filter tema karya">
        {themes.map((t) => (
          <TabsTrigger key={t.id} value={t.id}>
            {t.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value={theme} forceMount>
        <AnimatePresence mode="wait">
          <motion.ul
            key={theme}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45 }}
            className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
          >
            {list.map((work, i) => (
              <motion.li
                key={work.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="group relative overflow-hidden bg-navy-deep"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={workImages[work.id] ?? workImages["siaga-aceh"]}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/35 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 text-paper">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                    {work.themeLabel} · {work.status === "publik" ? "Publik" : "Internal"}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold leading-tight">
                    {work.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-paper/70">{work.summary}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                    {work.links?.length ? (
                      work.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-gold transition hover:text-paper"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ))
                    ) : (
                      <span className="italic text-paper/45">Internal</span>
                    )}
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </TabsContent>

      {compact ? (
        <div className="mt-10">
          <Button asChild variant="soft">
            <Link href="/karya/">Lihat semua karya</Link>
          </Button>
        </div>
      ) : null}
    </Tabs>
  );
}
