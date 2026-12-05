import { Scale } from "lucide-react";
import { T } from "@/lib/i18n";

const rules = [
  { bn: "স্ত্রী: সন্তান থাকলে ১/৮, না থাকলে ১/৪", en: "Wife: 1/8 with children, else 1/4" },
  { bn: "স্বামী: সন্তান থাকলে ১/৪, না থাকলে ১/২", en: "Husband: 1/4 with children, else 1/2" },
  { bn: "পিতা ও মাতা: সন্তান থাকলে প্রত্যেকে ১/৬", en: "Father and mother: 1/6 each with children" },
  { bn: "পুত্র ও কন্যা অবশিষ্টাংশ পান, পুত্র = ২ × কন্যা", en: "Sons and daughters share the residue, son = 2 × daughter" },
  { bn: "শুধু কন্যা: একজন ১/২, দুই বা ততোধিক মিলে ২/৩", en: "Daughters only: one gets 1/2, two or more share 2/3" },
];

export function FaraizRules() {
  return (
    <aside className="h-fit rounded-md border border-line bg-sheet p-6">
      <div className="flex items-center gap-2">
        <Scale className="h-4 w-4 text-muted" strokeWidth={1.6} />
        <h3 className="text-sm font-medium"><T bn="প্রয়োগকৃত নিয়ম" en="Rules applied" /></h3>
      </div>
      <p className="mt-1 text-xs text-muted"><T bn="মুসলিম ব্যক্তিগত আইন · মূল ওয়ারিশ" en="Muslim personal law · core heirs" /></p>
      <ul className="mt-4 space-y-2.5 text-sm">
        {rules.map((r) => (
          <li key={r.en} className="border-t border-line pt-2.5 leading-snug"><T {...r} /></li>
        ))}
      </ul>
      <p className="mt-5 rounded-sm bg-warn-wash px-3 py-2 text-xs leading-relaxed text-warn">
        <T
          bn="হিন্দু উত্তরাধিকার, উইল বা জটিল ক্ষেত্রে: “আইনজীবীর পর্যালোচনা প্রয়োজন”। শিকড় অনুমান করে না।"
          en="Hindu succession, wills or other complex cases: “Needs lawyer review”. Shikor never guesses."
        />
      </p>
    </aside>
  );
}
