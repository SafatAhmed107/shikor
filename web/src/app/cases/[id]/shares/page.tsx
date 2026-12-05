import { FileCheck2 } from "lucide-react";
import { FaraizRules } from "@/components/faraiz-rules";
import { ShareBars, ShareTable } from "@/components/share-table";
import { Eyebrow, NextStep, PageTitle } from "@/components/ui";
import { N, T } from "@/lib/i18n";
import { caseParams, getCase } from "@/mock/cases";

export const dynamicParams = false;
export const generateStaticParams = caseParams;

export default async function SharesPage({ params }: PageProps<"/cases/[id]/shares">) {
  const c = getCase((await params).id);
  const inh = c.inheritance;

  return (
    <>
      <PageTitle
        title={{ bn: "ওয়ারিশ অংশ (ফারায়েজ)", en: "Inheritance shares (Faraiz)" }}
        lead={{
          bn: "শৃঙ্খলে উত্তরাধিকার থাকলে প্রত্যেক ওয়ারিশের আইনসম্মত অংশ নির্ধারিত নিয়মে হিসাব করা হয়, তারপর প্রত্যেকের হস্তান্তরের সাথে মেলানো হয়।",
          en: "Where the chain includes an inheritance, each heir's legal share is calculated with fixed rules, then compared with what each heir transferred.",
        }}
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_300px]">
        <div>
          {inh ? (
            <>
              <dl className="mb-8 grid grid-cols-3 border-y border-line">
                <div className="py-4">
                  <dt className="text-xs text-muted"><T bn="মৃত ব্যক্তি" en="Deceased" /></dt>
                  <dd className="mt-0.5 font-medium"><T {...inh.deceased} /></dd>
                </div>
                <div className="border-l border-line py-4 pl-5">
                  <dt className="text-xs text-muted"><T bn="মৃত্যু" en="Died" /></dt>
                  <dd className="mt-0.5 font-medium tabular"><T {...inh.died} /></dd>
                </div>
                <div className="border-l border-line py-4 pl-5">
                  <dt className="text-xs text-muted"><T bn="মোট জমি" en="Total land" /></dt>
                  <dd className="mt-0.5 font-medium tabular"><N v={inh.total} /> <T bn="শতাংশ" en="decimals" /></dd>
                </div>
              </dl>
              <ShareBars heirs={inh.heirs} total={inh.total} saleLabel={{ bn: "জামালের বিক্রয় দলিল ২০২৫", en: "Jamal's 2025 sale deed" }} />
              <div className="mt-10">
                <ShareTable heirs={inh.heirs} total={inh.total} />
              </div>
              <p className="mt-4 text-xs text-muted">
                <T
                  bn="অবশিষ্টাংশ: ৬০ − ৭.৫ = ৫২.৫ শতাংশ, পুত্র : পুত্র : কন্যা = ২ : ২ : ১ অনুপাতে ভাগ।"
                  en="Residue: 60 − 7.5 = 52.5 decimals, split son : son : daughter = 2 : 2 : 1."
                />
              </p>
              <div className="mt-8 border-l-2 border-risk pl-5">
                <Eyebrow className="text-risk"><T bn="ফলাফল" en="Result" /></Eyebrow>
                <p className="mt-2 text-[15px] leading-relaxed">
                  <T
                    bn="জামাল উত্তরাধিকার সূত্রে ২১ শতাংশের মালিক, কিন্তু ৪০ শতাংশ বিক্রি করেছেন। বাড়তি ১৯ শতাংশ অন্য ওয়ারিশদের, যার মধ্যে সালমার ১০.৫ শতাংশও আছে।"
                    en="Jamal inherited 21 decimals but sold 40. The extra 19 decimals belong to the other heirs, including Salma's 10.5 decimals."
                  />
                </p>
              </div>
            </>
          ) : (
            <div className="flex gap-4 rounded-md border border-line bg-sheet p-6">
              <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-ok" strokeWidth={1.6} />
              <div>
                <p className="font-medium"><T bn="উত্তরাধিকার হিসাব প্রযোজ্য নয়" en="No inheritance calculation needed" /></p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{c.noInheritance && <T {...c.noInheritance} />}</p>
              </div>
            </div>
          )}
          <p className="mt-8 text-sm text-muted">
            <T
              bn="মুসলিম ব্যক্তিগত আইন অনুযায়ী হিসাবকৃত। জটিল ক্ষেত্র আইনজীবীর পর্যালোচনায় পাঠানো হয়।"
              en="Calculated under Muslim personal law. Complex cases are referred for lawyer review."
            />
          </p>
        </div>
        <FaraizRules />
      </div>

      <NextStep href={`/cases/${c.id}/report/`} label={{ bn: "ভূমি স্বাস্থ্য রিপোর্ট", en: "Land Health Report" }} />
    </>
  );
}
