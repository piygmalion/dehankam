"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/data/site";

const nav = [
  { href: "/", label: "Beranda" },
  { href: "/tentang/", label: "Tentang" },
  { href: "/karya/", label: "Karya" },
  { href: "/pendekatan/", label: "Pendekatan" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/logo.png"
            alt={`Logo ${site.name}`}
            width={44}
            height={30}
            className="h-8 w-auto"
            priority
          />
          <span className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[0.04em] text-navy">
            {site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href.replace(/\/$/, ""));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  active ? "text-navy" : "text-slate hover:text-navy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/hubungi/"
            className="rounded-sm bg-navy px-3.5 py-2 text-sm font-semibold text-paper transition hover:bg-navy-deep"
          >
            Hubungi
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-navy/15 text-navy md:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex flex-col gap-1.5">
            <span className={`block h-0.5 w-5 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-5 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {open ? (
        <div className="border-t border-navy/10 bg-paper px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-base font-medium text-navy"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/hubungi/"
              className="mt-1 inline-flex w-fit rounded-sm bg-navy px-3.5 py-2 text-sm font-semibold text-paper"
              onClick={() => setOpen(false)}
            >
              Hubungi
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
