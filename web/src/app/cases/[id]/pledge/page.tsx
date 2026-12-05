import { EyeOff, Hash, KeyRound, ShieldAlert } from "lucide-react";
import { ButtonLink, Eyebrow, PageTitle } from "@/components/ui";
import { T } from "@/lib/i18n";
import { getCase } from "@/mock/cases";

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ id: "3" }];
}

export default async function PledgePage({ params }: PageProps<"/cases/[id]/pledge">) {
  const c = getCase((await params).id);
  const p = c.pledge!;

  return (
    <>
      <PageTitle
        eyebrow={{ bn: "ব্যাংক খ-এর দৃশ্য", en: "Bank B view" }}
        title={{ bn: "বন্ধক সতর্কতা", en: "Previously pledged alert" }}
      />

      <section className="rise mt-8 overflow-hidden rounded-md border border-risk/60 bg-sheet">
        <div className="flex items-start gap-4 bg-risk px-6 py-5 text-white sm:px-8">
          <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0" strokeWidth={1.6} />
          <div>
            <p className="text-xl font-semibold">
              <T bn="এই জমি আগেই বন্ধক হিসেবে নিবন্ধিত" en="This plot is already registered as pledged" />
            </p>
            <p className="mt-1 text-sm text-white/85">
              <T bn="শেয়ার্ড বন্ধক রেজিস্টারে একটি সক্রিয় বন্ধক পাওয়া গেছে — কনসোর্টিয়ামের সাথে যোগাযোগ করুন।" en="An active pledge was found in the shared pledge register — contact the consortium." />
            </p>
          </div>
        </div>
        <dl className="grid sm:grid-cols-4">
          {[
            { k: { bn: "জমির পরিচয়", en: "Plot identity" }, v: p.plotKey },
            { k: { bn: "মৌজা", en: "Mouza" }, v: c.mouza },
            { k: { bn: "বন্ধকের তারিখ", en: "Pledged on" }, v: p.pledgedOn },
            { k: { bn: "অবস্থা", en: "Status" }, v: p.status, risk: true },
          ].map((row, i) => (
            <div key={i} className={`border-line p-6 sm:px-8 ${i > 0 ? "border-t sm:border-l sm:border-t-0" : ""}`}>
              <dt className="text-xs text-muted"><T {...row.k} /></dt>
              <dd className={`mt-1 font-medium ${row.risk ? "text-risk" : ""}`}><T {...row.v} /></dd>
            </div>
          ))}
        </dl>
        <div className="grid border-t border-line sm:grid-cols-2">
          {[
            { k: { bn: "বন্ধকদাতা প্রতিষ্ঠান", en: "Pledging lender" } },
            { k: { bn: "ঋণগ্রহীতা", en: "Borrower" } },
          ].map((row, i) => (
            <div key={i} className={`flex items-center justify-between gap-4 p-6 sm:px-8 ${i > 0 ? "border-t border-line sm:border-l sm:border-t-0" : ""}`}>
              <span className="text-sm text-muted"><T {...row.k} /></span>
              <span className="inline-flex items-center gap-2 text-sm text-muted">
                <EyeOff className="h-4 w-4" strokeWidth={1.6} />
                <T bn="গোপন রাখা হয়েছে" en="Not revealed" />
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Eyebrow><T bn="রেজিস্টার কীভাবে কাজ করে" en="How the register works" /></Eyebrow>
          <h2 className="mt-3 text-xl font-semibold tracking-tight">
            <T bn="গ্রাহকের তথ্য ভাগ না করেই দ্বৈত বন্ধক ধরা" en="Catching double pledges without sharing customer data" />
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            <T
              bn="কোনো জমি বন্ধক রাখা হলে রেজিস্টারে শুধু জমির পরিচয়ের একটি কোডেড হ্যাশ (জরিপ + জেএল নং + দাগ নং, কনসোর্টিয়ামের গোপন চাবি দিয়ে), বন্ধকের অবস্থা ও তারিখ সংরক্ষিত হয়। অন্য ব্যাংক একই জমি যাচাই করলে শুধু জানতে পারে যে এটি আগেই বন্ধক, কিন্তু কে বন্ধক রেখেছে বা ঋণগ্রহীতা কে তা দেখতে পারে না।"
              en="When a plot is pledged, the register stores only a coded hash of the plot's identity (survey + JL no. + dag no., keyed with a consortium secret), plus the pledge status and date. Another bank checking the same plot learns only that it is already pledged — not who holds the pledge or who the borrower is."
            />
          </p>
        </div>

        <div className="rounded-md border border-line bg-sheet p-6 sm:p-8">
          <ol className="space-y-6">
            <li className="flex gap-4">
              <Hash className="mt-0.5 h-4 w-4 shrink-0 text-muted" strokeWidth={1.6} />
              <div className="min-w-0">
                <p className="text-sm font-medium"><T bn="জমির পরিচয়" en="Plot identity" /></p>
                <code className="mt-1 block text-sm text-muted">RS · JL 89 · Dag 517</code>
              </div>
            </li>
            <li className="flex gap-4">
              <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-muted" strokeWidth={1.6} />
              <div className="min-w-0">
                <p className="text-sm font-medium"><T bn="কনসোর্টিয়াম চাবি দিয়ে হ্যাশ" en="Keyed hash with the consortium secret" /></p>
                <code className="mt-1 block truncate text-sm text-muted">{p.keyedHash}</code>
              </div>
            </li>
            <li className="flex gap-4">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-risk" strokeWidth={1.6} />
              <div className="min-w-0">
                <p className="text-sm font-medium"><T bn="রেজিস্টারে মিল" en="Match in the register" /></p>
                <p className="mt-1 text-sm text-muted">
                  <T bn="অবস্থা: সক্রিয় · তারিখ: ১৪ আগস্ট ২০২৬" en="Status: active · Date: 14 Aug 2026" />
                </p>
              </div>
            </li>
          </ol>
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6 text-sm">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-ok"><T bn="সংরক্ষিত" en="Stored" /></p>
              <ul className="mt-2 space-y-1 text-muted">
                <li><T bn="কোডেড জমি আইডি" en="Coded plot ID" /></li>
                <li><T bn="বন্ধকের অবস্থা" en="Pledge status" /></li>
                <li><T bn="তারিখ" en="Date" /></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-risk"><T bn="সংরক্ষিত নয়" en="Never stored" /></p>
              <ul className="mt-2 space-y-1 text-muted">
                <li><T bn="ঋণগ্রহীতার নাম" en="Borrower's name" /></li>
                <li><T bn="ব্যাংকের নাম" en="Lender's name" /></li>
                <li><T bn="ঋণের পরিমাণ" en="Loan amount" /></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
        <p className="text-sm text-muted">
          <T bn="সুপারিশ: বিদ্যমান বন্ধক মুক্ত না হওয়া পর্যন্ত এগোবেন না।" en="Recommendation: do not proceed until the existing pledge is released." />
        </p>
        <ButtonLink href="/cases/" variant="ghost"><T bn="সব কেস" en="All cases" /></ButtonLink>
      </div>
    </>
  );
}
