"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { themes, works, type WorkTheme } from "@/data/site";

export function WorkFilter({ compact = false }: { compact?: boolean }) {
  const [theme, setTheme] = useState<WorkTheme | "semua">("semua");

  const filtered = useMemo(
    () => (theme === "semua" ? works : works.filter((w) => w.theme === theme)),
    [theme],
  );

  const list = compact ? filtered.slice(0, 6) : filtered;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter tema karya">
        {themes.map((t) => {
          const active = theme === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTheme(t.id)}
              className={`rounded-sm px-3 py-1.5 text-sm font-medium transition ${
                active
                  ? "bg-navy text-paper"
                  : "border border-navy/15 bg-paper text-slate hover:border-navy/40 hover:text-navy"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <ul className="mt-8 divide-y divide-navy/10 border-y border-navy/10">
        {list.map((work) => (
          <li key={work.id} className="grid gap-4 py-7 md:grid-cols-[1.4fr_1fr] md:gap-10">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">
                <span>{work.themeLabel}</span>
                <span className="text-navy/25">·</span>
                <span className="text-slate">{work.artifact}</span>
                <span className="text-navy/25">·</span>
                <span className={work.status === "publik" ? "text-navy" : "text-slate"}>
                  {work.status === "publik" ? "Publik" : "Internal"}
                </span>
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-navy md:text-[1.75rem]">
                {work.title}
              </h3>
              <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-slate">
                {work.summary}
              </p>
              {work.note ? (
                <p className="mt-3 text-sm text-slate/80">{work.note}</p>
              ) : null}
            </div>
            <div className="space-y-3 text-sm text-slate">
              <p>
                <span className="font-semibold text-navy">Peran DEHANKAM.</span> {work.role}
              </p>
              <p>
                <span className="font-semibold text-navy">Output.</span> {work.output}
              </p>
              {work.links?.length ? (
                <div className="flex flex-wrap gap-3 pt-1">
                  {work.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-navy underline decoration-gold/70 underline-offset-4 transition hover:text-gold-deep"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="pt-1 text-sm italic text-slate/70">Tautan tidak ditampilkan (internal).</p>
              )}
            </div>
          </li>
        ))}
      </ul>

      {compact ? (
        <div className="mt-8">
          <Link
            href="/karya/"
            className="inline-flex rounded-sm border border-navy/20 px-4 py-2.5 text-sm font-semibold text-navy transition hover:border-gold hover:text-gold-deep"
          >
            Lihat semua karya
          </Link>
        </div>
      ) : null}
    </div>
  );
}
