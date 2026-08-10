import type { Metadata } from "next";
import { approaches, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Pendekatan",
  description: `Metode kerja ${site.name}: riset, data intelligence, pemetaan, briefing.`,
};

export default function PendekatanPage() {
  return (
    <div className="atmosphere">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
          Metode
        </p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-semibold text-navy md:text-5xl">
          Pendekatan
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate">
          Empat langkah berulang yang muncul di hampir seluruh karya: dari sumber ke sinyal,
          dari peta ke keputusan.
        </p>

        <ol className="mt-14 space-y-0">
          {approaches.map((item, i) => (
            <li
              key={item.title}
              className="grid gap-4 border-t border-navy/10 py-10 md:grid-cols-[120px_1fr]"
            >
              <p className="font-[family-name:var(--font-display)] text-4xl font-semibold text-gold">
                {String(i + 1).padStart(2, "0")}
              </p>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-navy">
                  {item.title}
                </h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-slate">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
