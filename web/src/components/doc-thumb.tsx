import type { DocType } from "@/mock/types";

const titles: Record<DocType, string> = {
  deed: "সাফ কবলা দলিল",
  khatian: "খতিয়ান",
  mutation: "নামজারি খতিয়ান",
  tax: "ভূমি উন্নয়ন কর রসিদ",
  warish: "ওয়ারিশ সনদ",
};

function Lines({ y, n, gap = 7, x = 14, w = 92, short = true }: { y: number; n: number; gap?: number; x?: number; w?: number; short?: boolean }) {
  return (
    <>
      {Array.from({ length: n }).map((_, i) => (
        <line
          key={i}
          x1={x}
          x2={x + (short && i === n - 1 ? w * 0.55 : w - ((i * 13) % 17))}
          y1={y + i * gap}
          y2={y + i * gap}
          stroke="#D9D6CE"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ))}
    </>
  );
}

function Table({ y, rows, cols }: { y: number; rows: number; cols: number[] }) {
  const h = rows * 9;
  return (
    <g stroke="#CFCBC2" strokeWidth="0.6" fill="none">
      <rect x="10" y={y} width="100" height={h} />
      {Array.from({ length: rows - 1 }).map((_, i) => (
        <line key={i} x1="10" x2="110" y1={y + (i + 1) * 9} y2={y + (i + 1) * 9} />
      ))}
      {cols.map((c) => (
        <line key={c} x1={c} x2={c} y1={y} y2={y + h} />
      ))}
      {Array.from({ length: rows }).map((_, r) => (
        <line key={`t${r}`} x1="13" x2={r === 0 ? 30 : 26} y1={y + r * 9 + 4.5} y2={y + r * 9 + 4.5} stroke={r === 0 ? "#B8B4AA" : "#DDD9D0"} strokeWidth="2" strokeLinecap="round" />
      ))}
    </g>
  );
}

/** An illustrated, clearly fictional sample document. Not a reproduction of any real record. */
export function DocThumb({ type, className = "" }: { type: DocType; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[3px] border border-line bg-sheet shadow-[0_1px_0_#e2e0da,0_8px_24px_-16px_rgba(26,26,26,0.25)] ${className}`}>
      <svg viewBox="0 0 120 160" className="block h-full w-full" aria-hidden>
        <rect width="120" height="160" fill={type === "deed" ? "#FBF8F1" : "#FFFFFF"} />
        {type === "deed" && <rect x="0" y="0" width="120" height="22" fill="#EFE7D6" />}
        <text x="60" y={type === "deed" ? 14 : 15} textAnchor="middle" className="bn" fontSize="7.5" fontWeight="600" fill="#3a3a3a">
          {titles[type]}
        </text>
        <line x1="34" x2="86" y1="24" y2="24" stroke="#CFCBC2" strokeWidth="0.6" />

        {type === "deed" && (
          <>
            <Lines y={34} n={6} />
            <Lines y={84} n={5} />
            <circle cx="88" cy="136" r="11" fill="none" stroke="#B5452F" strokeOpacity="0.45" strokeWidth="1.2" />
            <circle cx="88" cy="136" r="7.5" fill="none" stroke="#B5452F" strokeOpacity="0.3" strokeWidth="0.8" />
            <path d="M18 140 q6 -8 12 0 t12 0" stroke="#6E6E6E" strokeWidth="0.9" fill="none" />
          </>
        )}
        {type === "khatian" && (
          <>
            <Lines y={33} n={2} gap={6} />
            <Table y={48} rows={6} cols={[40, 72, 90]} />
            <Table y={112} rows={3} cols={[50, 80]} />
          </>
        )}
        {type === "mutation" && (
          <>
            <Lines y={33} n={2} gap={6} />
            <Table y={48} rows={4} cols={[45, 78]} />
            <Lines y={92} n={3} />
            <rect x="80" y="122" width="26" height="26" fill="none" stroke="#1A1A1A" strokeOpacity="0.55" strokeWidth="0.8" />
            <path d="M84 126h6v6h-6zM96 126h6v6h-6zM84 138h6v6h-6zM93 136h3v3h-3zM98 140h4v4h-4z" fill="#1A1A1A" fillOpacity="0.55" />
          </>
        )}
        {type === "tax" && (
          <>
            <Lines y={34} n={3} gap={6} w={70} />
            <Table y={56} rows={5} cols={[70]} />
            <line x1="64" x2="108" y1="112" y2="112" stroke="#1A1A1A" strokeOpacity="0.5" strokeWidth="0.8" />
            <rect x="12" y="122" width="22" height="22" fill="none" stroke="#1A1A1A" strokeOpacity="0.55" strokeWidth="0.8" />
            <path d="M15 125h5v5h-5zM26 125h5v5h-5zM15 136h5v5h-5zM23 134h3v3h-3z" fill="#1A1A1A" fillOpacity="0.55" />
          </>
        )}
        {type === "warish" && (
          <>
            <Lines y={36} n={3} />
            {[66, 78, 90, 102].map((y) => (
              <g key={y}>
                <circle cx="17" cy={y} r="1.6" fill="#B8B4AA" />
                <line x1="23" x2="84" y1={y} y2={y} stroke="#D9D6CE" strokeWidth="2.2" strokeLinecap="round" />
              </g>
            ))}
            <circle cx="30" cy="134" r="10" fill="none" stroke="#3F6B3A" strokeOpacity="0.4" strokeWidth="1" />
            <path d="M74 136 q5 -7 10 0 t10 0" stroke="#6E6E6E" strokeWidth="0.9" fill="none" />
          </>
        )}

        <text x="60" y="96" textAnchor="middle" transform="rotate(-28 60 96)" className="bn" fontSize="22" fontWeight="700" fill="#1A1A1A" fillOpacity="0.045">
          নমুনা
        </text>
      </svg>
      <span className="absolute bottom-1 right-1.5 text-[8px] uppercase tracking-wider text-muted/70">Sample</span>
    </div>
  );
}
