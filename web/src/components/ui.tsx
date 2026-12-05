import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { T, type Bi } from "@/lib/i18n";
import type { Tone } from "@/mock/types";

export const toneText: Record<Tone, string> = { risk: "text-risk", warn: "text-warn", ok: "text-ok" };
export const toneBg: Record<Tone, string> = { risk: "bg-risk", warn: "bg-warn", ok: "bg-ok" };
export const toneWash: Record<Tone, string> = { risk: "bg-risk-wash", warn: "bg-warn-wash", ok: "bg-ok-wash" };
export const toneBorder: Record<Tone, string> = { risk: "border-risk", warn: "border-warn", ok: "border-ok" };

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[11px] font-medium uppercase tracking-[0.14em] text-muted ${className}`}>{children}</p>
  );
}

export function Badge({ tone, label, solid = false }: { tone: Tone; label: Bi; solid?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${
        solid ? `${toneBg[tone]} text-white` : `${toneWash[tone]} ${toneText[tone]}`
      }`}
    >
      {!solid && <span className={`h-1.5 w-1.5 rounded-full ${toneBg[tone]}`} />}
      <T {...label} />
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
  const styles =
    variant === "primary"
      ? "bg-ink text-paper hover:bg-black"
      : "border border-line bg-sheet text-ink hover:border-ink/40";
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}

/** Bottom-of-page navigation to the next step in the flow. */
export function NextStep({ href, label, hint }: { href: string; label: Bi; hint?: Bi }) {
  return (
    <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
      <p className="text-sm text-muted">{hint && <T {...hint} />}</p>
      <ButtonLink href={href}>
        <T {...label} />
        <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
      </ButtonLink>
    </div>
  );
}

export function PageTitle({ eyebrow, title, lead }: { eyebrow?: Bi; title: Bi; lead?: Bi }) {
  return (
    <div className="max-w-3xl">
      {eyebrow && (
        <Eyebrow className="mb-3">
          <T {...eyebrow} />
        </Eyebrow>
      )}
      <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-[28px] sm:leading-tight">
        <T {...title} />
      </h1>
      {lead && (
        <p className="mt-3 text-[15px] leading-relaxed text-muted">
          <T {...lead} />
        </p>
      )}
    </div>
  );
}
