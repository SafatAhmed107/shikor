import { DocThumb } from "@/components/doc-thumb";
import { NextStep, PageTitle, toneText } from "@/components/ui";
import { N, T } from "@/lib/i18n";
import { caseParams, getCase } from "@/mock/cases";
import { docTypeLabel } from "@/mock/labels";

export const dynamicParams = false;
export const generateStaticParams = caseParams;

export default async function DocumentsPage({ params }: PageProps<"/cases/[id]/documents">) {
  const c = getCase((await params).id);
  return (
    <>
      <PageTitle
        title={{ bn: "শনাক্ত দলিল", en: "Documents recognised" }}
        lead={{
          bn: "প্রতিটি দলিলের ধরন শনাক্ত করে মূল তথ্য বের করা হয়েছে। ভুল থাকলে কর্মকর্তা যেকোনো ঘর সংশোধন করতে পারেন।",
          en: "Each document has been classified and its key fields extracted. An officer can correct any field before the checks run.",
        }}
      />

      <ul className="mt-10 grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2">
        {c.docs.map((d, i) => (
          <li key={d.id} className="rise flex gap-6 bg-paper p-6" style={{ animationDelay: `${i * 80}ms` }}>
            <DocThumb type={d.type} className="aspect-[3/4] w-24 shrink-0 sm:w-28" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-sm bg-ink px-2 py-0.5 text-xs font-medium text-paper">
                  <T {...docTypeLabel[d.type]} />
                </span>
                <span className="text-xs text-muted tabular">
                  <T bn="নিশ্চয়তা" en="Confidence" /> <N v={d.confidence.toFixed(2)} />
                </span>
              </div>
              <p className="mt-2 text-sm text-muted"><T {...d.ref} /></p>
              <dl className="mt-4 text-sm">
                {d.fields.map((fl, j) => (
                  <div key={j} className={`grid grid-cols-[110px_1fr] gap-3 py-1.5 ${fl.label.en ? "border-t border-line" : ""}`}>
                    <dt className="text-muted"><T {...fl.label} /></dt>
                    <dd className={fl.tone ? `font-medium ${toneText[fl.tone]}` : ""}><T {...fl.value} /></dd>
                  </div>
                ))}
              </dl>
            </div>
          </li>
        ))}
      </ul>

      <NextStep
        href={`/cases/${c.id}/chain/`}
        label={{ bn: "মালিকানা শৃঙ্খল দেখুন", en: "View ownership chain" }}
        hint={{ bn: "সব দলিল থেকে মালিকানার একটি গ্রাফ তৈরি হবে।", en: "The documents are combined into one ownership graph." }}
      />
    </>
  );
}
