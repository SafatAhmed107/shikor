"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoMark } from "./logo";
import { T, useLang, type Lang } from "@/lib/i18n";

const nav = [
  { href: "/cases/", bn: "ঋণ যাচাই", en: "Lender Check", match: "/cases" },
  { href: "/family/", bn: "ওয়ারিশ হিসাব", en: "Family Share", match: "/family" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLang } = useLang();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Shikor home">
            <LogoMark />
            <span className="flex items-baseline gap-1.5">
              <span className="bn text-lg font-semibold leading-none">শিকড়</span>
              <span className="text-sm text-muted">Shikor</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {nav.map((n) => {
              const active = pathname.startsWith(n.match);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`text-sm transition-colors ${active ? "text-ink" : "text-muted hover:text-ink"}`}
                >
                  <T bn={n.bn} en={n.en} />
                  {active && <span className="mt-0.5 block h-px bg-ink" />}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted sm:inline">
            <T bn="মকআপ · কাল্পনিক তথ্য" en="Mockup · fictional data" />
          </span>
          <div role="group" aria-label="Language" className="flex rounded-md border border-line bg-sheet p-0.5 text-xs">
            {(["bn", "en"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded px-2.5 py-1 transition-colors ${
                  lang === l ? "bg-ink text-paper" : "text-muted hover:text-ink"
                } ${l === "bn" ? "bn" : ""}`}
              >
                {l === "bn" ? "বাংলা" : "English"}
              </button>
            ))}
          </div>
        </div>
      </div>
      <nav className="flex gap-6 border-t border-line px-5 py-2 md:hidden">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className={`text-sm ${pathname.startsWith(n.match) ? "text-ink" : "text-muted"}`}>
            <T bn={n.bn} en={n.en} />
          </Link>
        ))}
      </nav>
    </header>
  );
}
