import { HeartHandshake } from "lucide-react";
import { FaraizRules } from "@/components/faraiz-rules";
import { ShareBars, ShareTable } from "@/components/share-table";
import { ButtonLink, Container, Eyebrow, PageTitle } from "@/components/ui";
import { N, T } from "@/lib/i18n";
import { getCase } from "@/mock/cases";

function Field({ label, children }: { label: { bn: string; en: string }; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs text-muted"><T {...label} /></span>
      <span className="mt-1.5 flex h-10 items-center rounded-md border border-line bg-sheet px-3 text-sm">{children}</span>
    </label>
  );
}

function Count({ label, n }: { label: { bn: string; en: string }; n: number }) {
  return (
    <div className="flex items-center justify-between border-t border-line py-2.5 text-sm">
      <span className={n ? "" : "text-muted"}><T {...label} /></span>
      <span className="flex items-center gap-3">
        <span className="flex h-6 w-6 items-center justify-center rounded border border-line text-muted">−</span>
        <span className="w-4 text-center font-medium tabular"><N v={n} /></span>
        <span className="flex h-6 w-6 items-center justify-center rounded border border-line text-muted">+</span>
      </span>
    </div>
  );
}

export default function FamilyPage() {
  const inh = getCase("2").inheritance!;
  const heirs = inh.heirs.map((h) => ({ ...h, transferred: undefined }));

  return (
    <Container className="pt-12">
      <PageTitle
        eyebrow={{ bn: "ওয়ারিশ হিসাব · কন্যা, বিধবা ও আইনি সহায়তা সংস্থার জন্য বিনামূল্যে", en: "Family Share · free for daughters, widows and legal-aid NGOs" }}
        title={{ bn: "পরিবারের প্রত্যেকের আইনসম্মত অংশ জানুন", en: "Know every family member's legal share" }}
        lead={{
          bn: "বাবা মারা যাওয়ার পর ভাইয়েরা প্রায়ই পুরো জমি নিজেদের মনে করে বিক্রি করেন। ওয়ারিশ হিসাব দেখায় প্রত্যেক কন্যা ও বিধবার অংশ কত, যাতে তাঁরা নিজের অধিকার জানেন।",
          en: "After a father dies, brothers often sell the whole plot as if it were theirs alone. Family Share shows what each daughter and widow is owed, so they know their rights.",
        }}
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[320px_1fr]">
        <form className="h-fit space-y-5 rounded-md border border-line bg-sheet/60 p-6" aria-label="Family details (preview)">
          <Eyebrow><T bn="তথ্য" en="Details" /></Eyebrow>
          <Field label={{ bn: "মৃত ব্যক্তির নাম", en: "Name of the deceased" }}><T {...inh.deceased} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label={{ bn: "জমির পরিমাণ", en: "Land area" }}>
              <N v={60} />&nbsp;<span className="text-muted"><T bn="শতাংশ" en="dec" /></span>
            </Field>
            <Field label={{ bn: "ধর্ম / আইন", en: "Law" }}><T bn="মুসলিম" en="Muslim" /></Field>
          </div>
          <div>
            <span className="text-xs text-muted"><T bn="জীবিত ওয়ারিশ" en="Surviving heirs" /></span>
            <div className="mt-2">
              <Count label={{ bn: "স্ত্রী", en: "Wife" }} n={1} />
              <Count label={{ bn: "পুত্র", en: "Sons" }} n={2} />
              <Count label={{ bn: "কন্যা", en: "Daughters" }} n={1} />
              <Count label={{ bn: "পিতা", en: "Father" }} n={0} />
              <Count label={{ bn: "মাতা", en: "Mother" }} n={0} />
            </div>
          </div>
          <p className="text-xs text-muted"><T bn="মকআপ: নমুনা পরিবারের তথ্য আগে থেকে পূরণ করা।" en="Mockup: pre-filled with a sample family." /></p>
        </form>

        <div>
          <ShareBars heirs={heirs} total={inh.total} />
          <div className="mt-10">
            <ShareTable heirs={heirs} total={inh.total} showTransfers={false} />
          </div>
          <div className="mt-8 flex gap-4 border-l-2 border-ok pl-5">
            <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-ok" strokeWidth={1.6} />
            <p className="text-[15px] leading-relaxed">
              <T
                bn="সালমার অংশ ১০.৫ শতাংশ এবং রহিমার অংশ ৭.৫ শতাংশ। তাঁদের লিখিত সম্মতি ছাড়া কোনো ভাই এই অংশ বিক্রি বা বন্ধক রাখতে পারেন না।"
                en="Salma's share is 10.5 decimals and Rahima's is 7.5. No brother can sell or mortgage these shares without their written consent."
              />
            </p>
          </div>
          <p className="mt-8 text-sm text-muted">
            <T
              bn="মুসলিম ব্যক্তিগত আইন অনুযায়ী হিসাবকৃত। জটিল ক্ষেত্র আইনজীবীর পর্যালোচনায় পাঠানো হয়।"
              en="Calculated under Muslim personal law. Complex cases are referred for lawyer review."
            />
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/cases/2/shares/" variant="ghost">
              <T bn="এই পরিবারের জমি বিক্রির কেস দেখুন" en="See the sale case for this family" />
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <FaraizRules />
      </div>
    </Container>
  );
}
