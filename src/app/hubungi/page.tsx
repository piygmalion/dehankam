import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Hubungi",
  description: `Hubungi ${site.name} untuk diskusi kajian dan kolaborasi.`,
};

export default function HubungiPage() {
  return (
    <div className="atmosphere">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
          Kontak
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold text-navy md:text-5xl">
          Hubungi DEHANKAM
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate">
          Untuk diskusi kajian, briefing, atau pengembangan artefak analitik — kirim pesan ke
          alamat berikut.
        </p>

        <div className="mt-12 border-l-2 border-gold pl-6">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate">
            Email
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-2 inline-block font-[family-name:var(--font-display)] text-3xl font-semibold text-navy transition hover:text-gold-deep"
          >
            {site.email}
          </a>
        </div>
      </div>
    </div>
  );
}
