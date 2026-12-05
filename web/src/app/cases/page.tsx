import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import { Badge, Container, Eyebrow, PageTitle } from "@/components/ui";
import { N, T } from "@/lib/i18n";
import { cases } from "@/mock/cases";
import { statusLabel, statusTone } from "@/mock/labels";

export default function CasesPage() {
  const flagged = cases.filter((c) => c.status !== "clean").length;

  return (
    <Container className="pt-12">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <PageTitle
          eyebrow={{ bn: "ঋণ যাচাই · নমুনা ব্যাংক লিমিটেড, ক্রেডিট ডেস্ক", en: "Lender Check · Sample Bank Ltd., credit desk" }}
          title={{ bn: "জামানত যাচাই কেস", en: "Collateral cases" }}
          lead={{
            bn: "প্রতিটি কেসে ঋণগ্রহীতার জমির দলিলের ফাইল। একটি কেস খুলে দলিল আপলোড থেকে রিপোর্ট পর্যন্ত দেখুন।",
            en: "Each case holds a borrower's land-document folder. Open one to go from upload to report.",
          }}
        />
        <button
          type="button"
          disabled
          title="Available in the build phase"
          className="inline-flex shrink-0 cursor-not-allowed items-center gap-2 rounded-md border border-line bg-sheet px-4 py-2.5 text-sm text-muted"
        >
          <Plus className="h-4 w-4" strokeWidth={1.75} />
          <T bn="নতুন কেস" en="New case" />
        </button>
      </div>

      <dl className="mt-10 grid grid-cols-3 border-y border-line">
        {[
          { k: { bn: "চলমান কেস", en: "Open cases" }, v: cases.length, cls: "" },
          { k: { bn: "পরিষ্কার", en: "Clean" }, v: cases.length - flagged, cls: "text-ok" },
          { k: { bn: "সতর্কতা আছে", en: "Flagged" }, v: flagged, cls: "text-risk" },
        ].map((s, i) => (
          <div key={i} className={`py-5 ${i > 0 ? "border-l border-line pl-6" : ""}`}>
            <dt className="text-xs text-muted"><T {...s.k} /></dt>
            <dd className={`mt-1 text-3xl font-semibold tabular ${s.cls}`}><N v={s.v} /></dd>
          </div>
        ))}
      </dl>

      <div className="mt-10">
        <div className="hidden grid-cols-[110px_1.3fr_1.6fr_90px_120px_110px_150px_20px] gap-4 border-b border-line pb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-muted lg:grid">
          <span><T bn="কেস" en="Case" /></span>
          <span><T bn="ঋণগ্রহীতা" en="Borrower" /></span>
          <span><T bn="জমি" en="Plot" /></span>
          <span className="text-right"><T bn="পরিমাণ" en="Area" /></span>
          <span className="text-right"><T bn="ঋণ" en="Loan" /></span>
          <span><T bn="গ্রহণ" en="Received" /></span>
          <span><T bn="অবস্থা" en="Status" /></span>
          <span />
        </div>
        <ul>
          {cases.map((c, i) => (
            <li key={c.id} className="rise" style={{ animationDelay: `${i * 70}ms` }}>
              <Link
                href={`/cases/${c.id}/upload/`}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-b border-line py-5 transition-colors hover:bg-sheet lg:grid-cols-[110px_1.3fr_1.6fr_90px_120px_110px_150px_20px] lg:gap-4"
              >
                <span className="text-xs tabular text-muted lg:text-sm">{c.code}</span>
                <span className="col-start-1 font-medium lg:col-start-auto">
                  <T {...c.applicant} />
                  <span className="block text-xs font-normal text-muted"><T {...c.purpose} /></span>
                </span>
                <span className="col-start-1 text-sm lg:col-start-auto">
                  <T {...c.mouza} /> · <T bn="জেএল" en="JL" /> <N v={c.jl} />
                  <span className="block text-xs text-muted">
                    <T bn="আরএস দাগ" en="RS dag" /> <N v={c.dag} /> · <T bn="খতিয়ান" en="Khatian" /> <N v={c.khatianNo} />
                  </span>
                </span>
                <span className="hidden text-right text-sm tabular lg:block">
                  <N v={c.area} /> <span className="text-muted"><T bn="শতাংশ" en="dec" /></span>
                </span>
                <span className="hidden text-right text-sm tabular lg:block"><T {...c.loan} /></span>
                <span className="hidden text-sm text-muted lg:block"><T {...c.received} /></span>
                <span className="col-start-2 row-span-3 row-start-1 lg:col-start-auto lg:row-span-1 lg:row-start-auto">
                  <Badge tone={statusTone[c.status]} label={statusLabel[c.status]} />
                </span>
                <ChevronRight className="hidden h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink lg:block" strokeWidth={1.5} />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 grid gap-6 text-sm text-muted md:grid-cols-3">
        <div>
          <Eyebrow className="mb-1.5"><T bn="কেস ১" en="Case 1" /></Eyebrow>
          <T bn="পরিষ্কার জমি: সব দলিল পরস্পর মিলেছে।" en="Clean plot: every document agrees." />
        </div>
        <div>
          <Eyebrow className="mb-1.5"><T bn="কেস ২" en="Case 2" /></Eyebrow>
          <T bn="বোনের অংশ: এক ভাই নিজের অংশের বেশি বিক্রি করেছেন।" en="The sister's share: one brother sold more than his share." />
        </div>
        <div>
          <Eyebrow className="mb-1.5"><T bn="কেস ৩" en="Case 3" /></Eyebrow>
          <T bn="দ্বৈত বন্ধক: একই জমি অন্য ব্যাংকে আগেই বন্ধক।" en="Double pledge: the same plot is already pledged at another bank." />
        </div>
      </div>
    </Container>
  );
}
