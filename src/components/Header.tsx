"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Beranda" },
  { href: "/tentang/", label: "Tentang" },
  { href: "/karya/", label: "Karya" },
  { href: "/pendekatan/", label: "Pendekatan" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || !isHome;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        solid
          ? "border-b border-navy/10 bg-paper/90 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt={`Logo ${site.name}`}
            width={44}
            height={30}
            className="h-8 w-auto"
            priority
          />
          <span
            className={cn(
              "font-[family-name:var(--font-display)] text-xl font-semibold tracking-[0.06em] transition-colors",
              solid ? "text-navy" : "text-paper",
            )}
          >
            {site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href.replace(/\/$/, ""));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  solid
                    ? active
                      ? "text-navy"
                      : "text-slate hover:text-navy"
                    : active
                      ? "text-paper"
                      : "text-paper/70 hover:text-paper",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Button asChild variant={solid ? "default" : "outline"} size="sm">
            <Link href="/hubungi/">Hubungi</Link>
          </Button>
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant={solid ? "ghost" : "outline"}
              size="icon"
              className={cn("md:hidden", !solid && "border-paper/30 text-paper")}
              aria-label="Buka menu"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{site.name}</SheetTitle>
              <p className="text-sm text-slate">{site.expansion}</p>
            </SheetHeader>
            <div className="flex flex-col gap-4">
              {nav.map((item) => (
                <SheetClose asChild key={item.href}>
                  <Link href={item.href} className="text-lg font-medium text-navy">
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <Button asChild className="mt-4 w-fit">
                  <Link href="/hubungi/">Hubungi</Link>
                </Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
