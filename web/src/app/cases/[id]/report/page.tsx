import { Download, FileText, ShieldAlert } from "lucide-react";
import { Badge, ButtonLink, Eyebrow, NextStep, toneBg, toneText, toneWash } from "@/components/ui";
import { N, T } from "@/lib/i18n";
import { caseParams, getCase } from "@/mock/cases";
import { docTypeLabel, toneLabel } from "@/mock/labels";
import type { Tone } from "@/mock/types";

export const dynamicParams = false;
export const generateStaticParams = caseParams;

const markBg: Record<Tone, string> = {
  risk: "bg-risk/15 text-risk decoration-risk",
  warn: "bg-warn/15 text-[#8a6413] decoration-warn",
  ok: "bg-ok/12 text-ok decoration-ok",
};

export default async function ReportPage({ params }: PageProps<"/cases/[id]/report">) {
  const c = getCase((await params).id);
  const counts = (["risk", "warn", "ok"] as Tone[]).map((t) => ({ t, n: c.findings.filter((f) => f.tone === t).length }));

  return (
    <>
      <article className="rounded-md border border-line bg-sheet shadow-[0_24px_48px_-36px_rgba(26,26,26,0.35)]">
        {/* Report header */}
        <header className="flex flex-col justify-between gap-6 border-b border-line p-6 sm:flex-row sm:items-start sm:p-10">
          <div>
            <Eyebrow><T bn="ভূমি স্বাস্থ্য রিপোর্ট" en="Land Health Report" /></Eyebrow>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">
              <T {...c.mouza} /> · <T bn="দাগ" en="Dag" /> <N v={c.dag} />
            </h1>
            <p className="mt-1 text-sm text-muted">
              {c.code} · <T bn="আরএস খতিয়ান" en="RS khatian" /> <N v={c.khatianNo} /> · <T bn="জেএল" en="JL" /> <N v={c.jl} /> ·{" "}
              <N v={c.area} /> <T bn="শতাংশ" en="decimals" />
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              title="Available in the build phase"
              className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-paper hover:bg-black"
            >
              <Download className="h-4 w-4" strokeWidth={1.75} />
              <T bn="পিডিএফ ডাউনলোড" en="Download PDF" />
            </button>
          </div>
        </header>

        {/* Verdict */}
        <section className={`grid gap-6 border-b border-line p-6 sm:p-10 md:grid-cols-[1fr_auto] md:items-center ${toneWash[c.verdict.tone]}`}>
          <div>
            <Eyebrow><T bn="সার্বিক মূল্যায়ন" en="Overall verdict" /></Eyebrow>
            <p className={`mt-3 flex items-center gap-3 text-3xl font-semibold tracking-tight ${toneText[c.verdict.tone]}`}>
              <span className={`h-3.5 w-3.5 rounded-full ${toneBg[c.verdict.tone]}`} />
              <T {...c.verdict.title} />
            </p>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed"><T {...c.verdict.summary} /></p>
          </div>
          <dl className="flex gap-8">
            {counts.map(({ t, n }) => (
              <div key={t}>
                <dt className="text-xs text-muted"><T {...toneLabel[t]} /></dt>
                <dd className={`mt-0.5 text-2xl font-semibold tabular ${n ? toneText[t] : "text-muted"}`}><N v={n} /></dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Findings */}
        <section className="p-6 sm:p-10">
          <Eyebrow><T bn="ফলাফল" en="Findings" /></Eyebrow>
          <ol className="mt-4">
            {c.findings.map((fd, i) => {
              const doc = fd.docId ? c.docs.find((d) => d.id === fd.docId) : undefined;
              return (
                <li key={i} className="rise grid gap-5 border-t border-line py-7 md:grid-cols-[150px_1fr]" style={{ animationDelay: `${i * 80}ms` }}>
                  <div className="flex items-start gap-3 md:flex-col">
                    <Badge tone={fd.tone} label={toneLabel[fd.tone]} solid={fd.tone === "risk"} />
                    <span className="text-sm font-medium"><T {...fd.title} /></span>
                  </div>
                  <div>
                    <p className="bn text-lg leading-snug">{fd.bn}</p>
                    <p className="mt-1 text-sm text-muted">{fd.en}</p>

                    <figure className="mt-4 rounded-sm border border-line bg-paper">
                      <figcaption className="flex items-center gap-2 border-b border-line px-4 py-2 text-xs text-muted">
                        {doc ? <FileText className="h-3.5 w-3.5" strokeWidth={1.6} /> : <ShieldAlert className="h-3.5 w-3.5" strokeWidth={1.6} />}
                        <T bn="উৎস" en="Source" />:{" "}
                        {doc ? (
                          <>
                            <T {...docTypeLabel[doc.type]} /> · <T {...doc.ref} />
                          </>
                        ) : (
                          fd.source && <T {...fd.source} />
                        )}
                      </figcaption>
                      <blockquote className="bn px-4 py-3 font-[450] leading-relaxed text-ink/80">
                        {fd.snippet.before}
                        <mark className={`rounded-[2px] px-1 py-0.5 underline decoration-2 underline-offset-4 ${markBg[fd.tone]}`}>
                          {fd.snippet.mark}
                        </mark>
                        {fd.snippet.after}
                      </blockquote>
                    </figure>

                    {fd.next && (
                      <p className="mt-3 text-sm">
                        <span className="text-muted"><T bn="পরবর্তী পদক্ষেপ" en="Next step" />: </span>
                        <T {...fd.next} />
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Recommendation */}
        <section className="border-t border-line p-6 sm:p-10">
          <div className={`border-l-2 pl-5 ${c.verdict.tone === "ok" ? "border-ok" : "border-risk"}`}>
            <Eyebrow><T bn="সুপারিশ" en="Recommendation" /></Eyebrow>
            <p className="mt-2 text-lg font-medium leading-snug"><T {...c.recommendation} /></p>
          </div>
        </section>

        <footer className="flex flex-col justify-between gap-2 border-t border-line px-6 py-5 text-xs text-muted sm:flex-row sm:px-10">
          <p>
            <T
              bn="এটি মানব পর্যালোচকের জন্য ঝুঁকির সতর্কতা, আইনি মতামত নয়।"
              en="Risk flags for a human reviewer, not a legal opinion."
            />
          </p>
          <p><T bn="শিকড় · নমুনা রিপোর্ট · কাল্পনিক তথ্য" en="Shikor · sample report · fictional data" /></p>
        </footer>
      </article>

      {c.pledge ? (
        <NextStep
          href={`/cases/${c.id}/pledge/`}
          label={{ bn: "বন্ধক সতর্কতা দেখুন", en: "View pledge alert" }}
          hint={{ bn: "শেয়ার্ড বন্ধক রেজিস্টারে এই দাগ পাওয়া গেছে।", en: "This plot was found in the shared pledge register." }}
        />
      ) : (
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-muted"><T bn="অন্য কেসগুলোও দেখুন।" en="Look at the other demo cases." /></p>
          <ButtonLink href="/cases/" variant="ghost"><T bn="সব কেস" en="All cases" /></ButtonLink>
        </div>
      )}
    </>
  );
}
