"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check } from "lucide-react";
import { N, T } from "@/lib/i18n";

const baseSteps = [
  { slug: "upload", bn: "আপলোড", en: "Upload" },
  { slug: "documents", bn: "শনাক্ত দলিল", en: "Documents" },
  { slug: "chain", bn: "মালিকানা শৃঙ্খল", en: "Ownership chain" },
  { slug: "shares", bn: "ওয়ারিশ অংশ", en: "Shares" },
  { slug: "report", bn: "রিপোর্ট", en: "Report" },
];

export function CaseStepper({ id, withPledge }: { id: string; withPledge: boolean }) {
  const pathname = usePathname();
  const steps = withPledge ? [...baseSteps, { slug: "pledge", bn: "বন্ধক সতর্কতা", en: "Pledge alert" }] : baseSteps;
  const current = Math.max(
    0,
    steps.findIndex((s) => pathname.replace(/\/$/, "").endsWith(`/${s.slug}`)),
  );

  return (
    <nav aria-label="Case steps" className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
      <ol className="flex min-w-max items-center gap-1 border-b border-line">
        {steps.map((s, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={s.slug}>
              <Link
                href={`/cases/${id}/${s.slug}/`}
                aria-current={active ? "step" : undefined}
                className={`relative flex items-center gap-2 px-3 pb-3 pt-1 text-sm transition-colors ${
                  active ? "text-ink" : done ? "text-ink/70 hover:text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] tabular ${
                    active
                      ? "border-ink bg-ink text-paper"
                      : done
                        ? "border-ink/30 text-ink/70"
                        : "border-line text-muted"
                  } ${s.slug === "pledge" && !active ? "border-risk/50 text-risk" : ""}`}
                >
                  {done ? <Check className="h-3 w-3" strokeWidth={2.25} /> : <N v={i + 1} />}
                </span>
                <T bn={s.bn} en={s.en} />
                {active && <span className="absolute inset-x-3 -bottom-px h-0.5 bg-ink" />}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
