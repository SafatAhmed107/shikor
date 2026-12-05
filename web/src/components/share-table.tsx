import { N, T, type Bi } from "@/lib/i18n";
import type { Heir } from "@/mock/types";
import { Badge } from "./ui";

const segColors = ["#8C8A84", "#1A1A1A", "#55534E", "#B7851A"];

export function ShareBars({ heirs, total, saleLabel }: { heirs: Heir[]; total: number; saleLabel?: Bi }) {
  const seller = heirs.find((h) => (h.transferred ?? 0) > h.decimals);
  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex justify-between text-xs text-muted">
          <span><T bn="উত্তরাধিকার অংশ" en="Inherited shares" /></span>
          <span className="tabular"><N v={total} /> <T bn="শতাংশ" en="decimals" /></span>
        </div>
        <div className="flex h-9 overflow-hidden rounded-sm">
          {heirs.map((h, i) => (
            <div
              key={h.name.en}
              className="flex items-center justify-center border-r border-paper text-[11px] font-medium text-white last:border-r-0"
              style={{ width: `${(h.decimals / total) * 100}%`, background: segColors[i % segColors.length] }}
              title={h.name.en}
            >
              <span className="truncate px-1"><N v={h.decimals} /></span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex text-[11px] text-muted">
          {heirs.map((h) => (
            <span key={h.name.en} className="truncate pr-1" style={{ width: `${(h.decimals / total) * 100}%` }}>
              <T {...h.name} />
            </span>
          ))}
        </div>
      </div>

      {seller && (
        <div>
          <div className="mb-2 flex justify-between text-xs text-muted">
            <span>{saleLabel ? <T {...saleLabel} /> : null}</span>
            <span className="tabular text-risk"><N v={seller.transferred!} /> <T bn="শতাংশ" en="decimals" /></span>
          </div>
          <div className="flex h-9 overflow-hidden rounded-sm bg-wash">
            <div className="flex items-center justify-center text-[11px] font-medium text-white" style={{ width: `${(seller.decimals / total) * 100}%`, background: "#1A1A1A" }}>
              <N v={seller.decimals} /> · <T bn="নিজের অংশ" en="own share" />
            </div>
            <div
              className="flex items-center justify-center text-[11px] font-medium text-white"
              style={{
                width: `${((seller.transferred! - seller.decimals) / total) * 100}%`,
                background: "#B5452F",
              }}
            >
              +<N v={seller.transferred! - seller.decimals} /> · <T bn="অন্যদের অংশ" en="others' shares" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ShareTable({ heirs, total, showTransfers = true }: { heirs: Heir[]; total: number; showTransfers?: boolean }) {
  const sum = heirs.reduce((s, h) => s + h.decimals, 0);
  return (
    <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
      <table className={`w-full text-sm ${showTransfers ? "min-w-[680px]" : "min-w-[520px]"}`}>
        <thead>
          <tr className="border-b border-ink/80 text-left text-[11px] uppercase tracking-[0.12em] text-muted">
            <th className="py-3 pr-4 font-medium"><T bn="ওয়ারিশ" en="Heir" /></th>
            <th className="py-3 pr-4 font-medium"><T bn="প্রয়োগকৃত নিয়ম" en="Rule applied" /></th>
            <th className="py-3 pr-4 text-right font-medium"><T bn="ভগ্নাংশ" en="Fraction" /></th>
            <th className="py-3 pr-4 text-right font-medium"><T bn="অংশ (শতাংশ)" en="Share (dec)" /></th>
            {showTransfers && <th className="py-3 pr-4 text-right font-medium"><T bn="হস্তান্তর" en="Transferred" /></th>}
            {showTransfers && <th className="py-3 font-medium" />}
          </tr>
        </thead>
        <tbody>
          {heirs.map((h) => {
            const over = (h.transferred ?? 0) > h.decimals;
            return (
              <tr key={h.name.en} className={`border-b border-line ${over ? "bg-risk-wash/60" : ""}`}>
                <td className="py-3.5 pr-4">
                  <span className={`font-medium ${over ? "text-risk" : ""}`}><T {...h.name} /></span>
                  <span className="block text-xs text-muted"><T {...h.relation} /></span>
                </td>
                <td className="py-3.5 pr-4 text-muted"><T {...h.rule} /></td>
                <td className="py-3.5 pr-4 text-right tabular"><T {...h.fraction} /></td>
                <td className="py-3.5 pr-4 text-right font-medium tabular"><N v={h.decimals} /></td>
                {showTransfers && <td className={`py-3.5 pr-4 text-right tabular ${over ? "font-semibold text-risk" : "text-muted"}`}>
                  {h.transferred !== undefined ? <N v={h.transferred} /> : "—"}
                </td>}
                {showTransfers && <td className="py-3.5 text-right">
                  {over ? (
                    <Badge tone="risk" label={{ bn: "অংশের বেশি", en: "Exceeds share" }} />
                  ) : (
                    <Badge tone="ok" label={{ bn: "ঠিক আছে", en: "Within share" }} />
                  )}
                </td>}
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="border-t border-ink/80">
            <td className="py-3.5 font-semibold" colSpan={3}><T bn="মোট" en="Total" /></td>
            <td className="py-3.5 pr-4 text-right font-semibold tabular">
              <N v={sum} /> <span className="text-ok">✓</span>
            </td>
            <td colSpan={showTransfers ? 2 : 1} className="py-3.5 text-xs text-muted">
              <T bn="আরএস খতিয়ানের পরিমাণ" en="RS khatian area" /> <N v={total} />
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
