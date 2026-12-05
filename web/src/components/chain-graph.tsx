"use client";

import { useState } from "react";
import { FileText, Landmark, ShieldAlert, Stamp, User } from "lucide-react";
import { T, useT } from "@/lib/i18n";
import { docTypeLabel } from "@/mock/labels";
import type { Case, ChainNode, ChainNodeKind, Tone } from "@/mock/types";
import { DocThumb } from "./doc-thumb";
import { Badge, Eyebrow } from "./ui";

const W = 1000;
const H = 440;
const NW = 150;
const NH = 64;

const stroke: Record<Tone | "base", string> = {
  base: "#BDB9AF",
  risk: "#B5452F",
  warn: "#B7851A",
  ok: "#3F6B3A",
};

const kindIcon: Record<ChainNodeKind, typeof User> = {
  owner: User,
  heir: User,
  person: User,
  deed: FileText,
  record: Stamp,
  bank: Landmark,
  register: ShieldAlert,
};

function edgePath(a: ChainNode, b: ChainNode) {
  const x1 = a.x + NW / 2;
  const x2 = b.x - NW / 2;
  const dx = (x2 - x1) / 2;
  return `M ${x1} ${a.y} C ${x1 + dx} ${a.y}, ${x2 - dx} ${b.y}, ${x2} ${b.y}`;
}

export function ChainGraph({ c }: { c: Case }) {
  const t = useT();
  const [selected, setSelected] = useState(c.chain.focus);
  const byId = Object.fromEntries(c.chain.nodes.map((n) => [n.id, n]));
  const node = byId[selected];
  const doc = node?.docId ? c.docs.find((d) => d.id === node.docId) : undefined;

  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
        <div className="w-fit min-w-full rounded-md border border-line bg-sheet">
        <div className="relative mx-auto" style={{ width: W, height: H }}>
          {/* faint grid, like survey paper */}
          <svg className="absolute inset-0" width={W} height={H} aria-hidden>
            <defs>
              <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M24 0H0V24" fill="none" stroke="#F0EEE8" strokeWidth="1" />
              </pattern>
              {(["base", "risk", "warn", "ok"] as const).map((k) => (
                <marker key={k} id={`arrow-${k}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M0 0.5 L7 4 L0 7.5" fill="none" stroke={stroke[k]} strokeWidth="1.2" />
                </marker>
              ))}
            </defs>
            <rect width={W} height={H} fill="url(#grid)" />
            {c.chain.edges.map((e, i) => {
              const a = byId[e.from];
              const b = byId[e.to];
              const k = e.tone ?? "base";
              return (
                <path
                  key={i}
                  d={edgePath(a, b)}
                  pathLength={1}
                  fill="none"
                  stroke={stroke[k]}
                  strokeWidth={e.tone === "risk" ? 1.8 : 1.2}
                  strokeDasharray={e.dashed ? "4 4" : undefined}
                  markerEnd={`url(#arrow-${k})`}
                  className={e.dashed ? "" : "draw"}
                  style={{ animationDelay: `${150 + i * 90}ms` }}
                />
              );
            })}
          </svg>

          {c.chain.edges.map((e, i) => {
            if (!e.label) return null;
            const a = byId[e.from];
            const b = byId[e.to];
            const mx = (a.x + NW / 2 + b.x - NW / 2) / 2;
            const my = (a.y + b.y) / 2;
            return (
              <span
                key={`l${i}`}
                className={`rise absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border bg-sheet px-2 py-px text-[11px] ${
                  e.tone === "risk" ? "border-risk/40 text-risk" : "border-line text-muted"
                }`}
                style={{ left: mx, top: my, animationDelay: `${500 + i * 60}ms` }}
              >
                <T {...e.label} />
              </span>
            );
          })}

          {c.chain.nodes.map((n, i) => {
            const Icon = kindIcon[n.kind];
            const active = n.id === selected;
            const toneBorder =
              n.tone === "risk" ? "border-risk" : n.tone === "warn" ? "border-warn" : "border-line";
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => setSelected(n.id)}
                aria-pressed={active}
                className={`rise absolute flex -translate-x-1/2 -translate-y-1/2 items-start gap-2.5 rounded-md border bg-sheet px-3 py-2.5 text-left transition-shadow hover:shadow-[0_6px_20px_-12px_rgba(26,26,26,0.45)] ${toneBorder} ${
                  active ? "ring-2 ring-ink ring-offset-2 ring-offset-sheet" : ""
                } ${n.tone === "risk" ? "bg-risk-wash" : ""}`}
                style={{ left: n.x, top: n.y, width: NW, minHeight: NH, animationDelay: `${i * 70}ms` }}
              >
                <Icon
                  className={`mt-0.5 h-4 w-4 shrink-0 ${n.tone === "risk" ? "text-risk" : n.tone === "warn" ? "text-warn" : "text-muted"}`}
                  strokeWidth={1.6}
                />
                <span className="min-w-0">
                  <span className={`block truncate text-[13px] font-semibold ${n.tone === "risk" ? "text-risk" : "text-ink"}`}>
                    <T {...n.label} />
                  </span>
                  <span className="block truncate text-[11px] text-muted">
                    <T {...n.sub} />
                  </span>
                </span>
                {n.badge && (
                  <span className="absolute -right-2 -top-2.5 rounded-full bg-risk px-2 py-px text-[10px] font-medium text-white">
                    <T {...n.badge} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-muted">
        <span className="flex items-center gap-1.5"><span className="h-0.5 w-5 bg-risk" /><T bn="ঝুঁকিপূর্ণ হস্তান্তর" en="Risky transfer" /></span>
        <span className="flex items-center gap-1.5"><span className="h-0.5 w-5 bg-[#BDB9AF]" /><T bn="হস্তান্তর" en="Transfer" /></span>
        <span className="flex items-center gap-1.5"><span className="h-0 w-5 border-t border-dashed border-muted" /><T bn="প্রস্তাবিত / প্রভাবিত" en="Proposed / affected" /></span>
        <span className="ml-auto"><T bn="যেকোনো নোডে ক্লিক করে উৎস দলিল দেখুন" en="Click any node to see its source document" /></span>
      </div>

      {node && (
        <section key={node.id} className="rise mt-8 grid gap-8 border-t border-line pt-8 md:grid-cols-[180px_1fr]">
          <div>
            {doc ? (
              <DocThumb type={doc.type} className="w-[150px]" />
            ) : (
              <div className="flex aspect-[3/4] w-[150px] flex-col items-center justify-center gap-2 rounded-[3px] border border-dashed border-line text-center text-xs text-muted">
                {node.kind === "register" ? <ShieldAlert className="h-5 w-5 text-risk" strokeWidth={1.5} /> : <Landmark className="h-5 w-5" strokeWidth={1.5} />}
                <span className="px-3">
                  {node.kind === "register" ? <T bn="রেজিস্টার এন্ট্রি" en="Register entry" /> : <T bn="কেস ফাইল" en="Case file" />}
                </span>
              </div>
            )}
          </div>
          <div>
            <Eyebrow>
              {doc ? (
                <>
                  <T bn="উৎস" en="Source" /> · <T {...docTypeLabel[doc.type]} /> · <T {...doc.ref} />
                </>
              ) : (
                <T bn="উৎস" en="Source" />
              )}
            </Eyebrow>
            <h3 className="mt-2 flex items-center gap-3 text-lg font-semibold">
              <T {...node.label} />
              {node.tone && node.tone !== "ok" && (
                <Badge tone={node.tone} label={node.tone === "risk" ? { bn: "ঝুঁকি", en: "Risk" } : { bn: "প্রভাবিত", en: "Affected" }} />
              )}
            </h3>
            <p className="mt-1 text-sm text-muted"><T {...node.sub} /></p>
            {node.note && <p className="mt-4 max-w-xl text-[15px] leading-relaxed"><T {...node.note} /></p>}
            {doc && (
              <dl className="mt-5 grid max-w-xl grid-cols-[minmax(110px,auto)_1fr] gap-x-6 text-sm">
                {doc.fields.map((fl, i) => (
                  <div key={i} className="contents">
                    <dt className="border-t border-line py-2 text-muted">{t(fl.label)}</dt>
                    <dd className={`border-t border-line py-2 ${fl.tone === "risk" ? "font-medium text-risk" : ""}`}>{t(fl.value)}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
