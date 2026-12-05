import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge, ButtonLink, Container, Eyebrow } from "@/components/ui";
import { N, T } from "@/lib/i18n";

const modes = [
  {
    href: "/cases/",
    bn: "ঋণ যাচাই",
    en: "Lender Check",
    who: { bn: "ব্যাংক, এনবিএফআই ও এমএফআই ক্রেডিট অফিসার", en: "Bank, NBFI and MFI credit officers" },
    q: { bn: "এই জমি কি জামানত হিসেবে নিরাপদ, আর এটি কি অন্য কোথাও আগেই বন্ধক?", en: "Is this collateral clean, and is it already pledged elsewhere?" },
  },
  {
    href: "/family/",
    bn: "ওয়ারিশ হিসাব",
    en: "Family Share",
    who: { bn: "কন্যা, বিধবা, ওয়ারিশ ও আইনি সহায়তা সংস্থা", en: "Daughters, widows, heirs and legal-aid NGOs" },
    q: { bn: "প্রত্যেক ওয়ারিশের আইনসম্মত অংশ কত, আর কেউ কি নিজের অংশের বেশি হস্তান্তর করেছেন?", en: "What is each heir's legal share, and has anyone transferred more than theirs?" },
  },
  {
    href: "/cases/2/upload/",
    bn: "ক্রেতা যাচাই",
    en: "Buyer Check",
    who: { bn: "জমির ক্রেতা ও প্রবাসী বাংলাদেশি", en: "Buyers and Bangladeshis abroad" },
    q: { bn: "বিক্রেতা কি সত্যিই যা বিক্রি করছেন তার মালিক?", en: "Does the seller actually own what they are selling?" },
  },
];

const steps = [
  { bn: "দলিলের ফাইল ছবি তুলুন", en: "Photograph the folder", d: { bn: "দলিল, খতিয়ান, নামজারি ও দাখিলা।", en: "Deed, khatians, mutation and tax receipt." } },
  { bn: "প্রতিটি দলিল পড়া", en: "Read every document", d: { bn: "ধরন শনাক্ত করে মালিক, দাগ, পরিমাণ ও তারিখ বের করা।", en: "Classify it and extract owner, dag, area and dates." } },
  { bn: "মালিকানা শৃঙ্খল তৈরি", en: "Rebuild the chain", d: { bn: "কে কখন কীভাবে মালিক হলেন, ফারায়েজ অংশসহ।", en: "Who owned what, when and how, with Faraiz shares." } },
  { bn: "অসংগতি রিপোর্ট", en: "Report contradictions", d: { bn: "বাংলায় লাল, হলুদ ও সবুজ সতর্কতা, উৎস লাইনসহ।", en: "Red, amber and green flags in Bangla, with the source line." } },
];

export default function Home() {
  return (
    <>
      <Container className="pt-16 sm:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div className="rise">
            <Eyebrow>
              <T bn="ভূমি দলিল যাচাই · বাংলাদেশ" en="Land document checks · Bangladesh" />
            </Eyebrow>
            <h1 className="mt-5 flex items-baseline gap-4">
              <span className="bn text-6xl font-semibold leading-none tracking-tight sm:text-7xl">শিকড়</span>
              <span className="text-2xl font-light text-muted sm:text-3xl">Shikor</span>
            </h1>
            <p className="mt-6 text-xl leading-snug sm:text-2xl">
              <T bn="প্রতিটি জমির একটি শিকড় আছে। শিকড় তা খুঁজে বের করে।" en="Every plot has a root. Shikor traces it." />
            </p>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
              <T
                bn="শিকড় জমির দলিল, খতিয়ান, নামজারি ও দাখিলা পড়ে মালিকানা ও উত্তরাধিকারের শৃঙ্খল পুনর্গঠন করে, এবং দলিলগুলোর মধ্যে কোথায় অসংগতি আছে তা বাংলায় জানায়। জমিটি অন্য কোথাও আগেই বন্ধক থাকলে ঋণদাতাকে সতর্ক করে।"
                en="Shikor reads a property's land documents — deed, khatians, mutation record and tax receipt — rebuilds the ownership and inheritance chain, and reports in Bangla wherever the documents contradict each other. It also warns a lender if the plot is already mortgaged elsewhere."
              />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/cases/">
                <T bn="ঋণ যাচাই শুরু করুন" en="Start a Lender Check" />
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </ButtonLink>
              <ButtonLink href="/cases/2/report/" variant="ghost">
                <T bn="নমুনা রিপোর্ট দেখুন" en="See a sample report" />
              </ButtonLink>
            </div>
          </div>

          {/* Report preview */}
          <Link
            href="/cases/2/report/"
            className="rise group block rounded-md border border-line bg-sheet p-6 shadow-[0_24px_48px_-32px_rgba(26,26,26,0.35)] transition-colors hover:border-ink/30 sm:p-7"
            style={{ animationDelay: "120ms" }}
          >
            <div className="flex items-center justify-between">
              <Eyebrow><T bn="ভূমি স্বাস্থ্য রিপোর্ট" en="Land Health Report" /></Eyebrow>
              <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-ink" strokeWidth={1.5} />
            </div>
            <p className="mt-3 text-sm text-muted">
              <T bn="শিমুলতলী · জেএল ৪৭ · দাগ ৪১২" en="Shimultoli · JL 47 · Dag 412" />
            </p>
            <div className="mt-5 flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-risk" />
              <span className="text-lg font-semibold text-risk"><T bn="উচ্চ ঝুঁকি" en="High risk" /></span>
            </div>
            <p className="bn mt-3 text-[15px] leading-relaxed">জামাল ৪০ শতাংশ বিক্রি করেছেন, কিন্তু তাঁর অংশ ২১ শতাংশ</p>
            <p className="mt-1 text-sm text-muted">Jamal sold 19 decimals more than he inherited, including Salma&apos;s share.</p>

            <div className="mt-6 space-y-2.5">
              <div className="flex justify-between text-xs text-muted">
                <span><T bn="উত্তরাধিকার অংশ" en="Inherited share" /></span>
                <span className="tabular"><N v={21} /> / <N v={60} /></span>
              </div>
              <div className="h-1.5 rounded-full bg-wash">
                <div className="h-full rounded-full bg-ink" style={{ width: "35%" }} />
              </div>
              <div className="flex justify-between text-xs text-muted">
                <span><T bn="বিক্রি করেছেন" en="Sold" /></span>
                <span className="tabular text-risk"><N v={40} /> / <N v={60} /></span>
              </div>
              <div className="relative h-1.5 rounded-full bg-wash">
                <div className="absolute inset-y-0 left-0 rounded-l-full bg-ink" style={{ width: "35%" }} />
                <div className="absolute inset-y-0 rounded-r-full bg-risk" style={{ left: "35%", width: "31.67%" }} />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
              <Badge tone="risk" label={{ bn: "অংশের বেশি বিক্রি", en: "Share exceeded" }} />
              <Badge tone="warn" label={{ bn: "নামজারি নেই", en: "Mutation missing" }} />
              <Badge tone="ok" label={{ bn: "নাম মিলেছে", en: "Name matched" }} />
            </div>
          </Link>
        </div>
      </Container>

      {/* Insight */}
      <section className="mt-24 border-y border-line bg-sheet">
        <Container className="grid gap-8 py-14 md:grid-cols-[1fr_1.4fr] md:items-center">
          <p className="text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
            <T bn="জালিয়াতি মানে একটি নকল কাগজ নয়। এটি দলিলগুলোর মধ্যে অসংগতি।" en="Fraud is rarely one fake paper. It is a contradiction between documents." />
          </p>
          <p className="text-[15px] leading-relaxed text-muted">
            <T
              bn="প্রতিটি দলিল আলাদাভাবে বৈধ দেখায়। সমস্যা ধরা পড়ে তখনই, যখন সেগুলো একসাথে মেলানো হয়: বিক্রেতা নিজের অংশের বেশি বিক্রি করেছেন, নাম রেকর্ডের সাথে মেলে না, জমিটি আগেই বন্ধক, অথবা তারিখ অসম্ভব।"
              en="Each document looks valid on its own. The problem only shows when they are read together: the seller sold more than they own, a name doesn't match the record, the plot is already pledged, or the dates are impossible."
            />
          </p>
        </Container>
      </section>

      {/* Modes */}
      <Container className="mt-20">
        <Eyebrow><T bn="তিনভাবে ব্যবহার, একই ইঞ্জিন" en="Three ways to use it, one engine" /></Eyebrow>
        <div className="mt-6 grid border-t border-line md:grid-cols-3">
          {modes.map((m, i) => (
            <Link
              key={m.href}
              href={m.href}
              className={`group flex flex-col border-b border-line py-8 md:border-b-0 md:px-8 ${i === 0 ? "md:pl-0" : "md:border-l"} ${i === 2 ? "md:pr-0" : ""}`}
            >
              <span className="text-xs tabular text-muted"><N v={`0${i + 1}`} /></span>
              <span className="bn mt-4 text-2xl font-semibold">{m.bn}</span>
              <span className="text-sm text-muted">{m.en}</span>
              <p className="mt-5 text-[15px] leading-relaxed"><T {...m.q} /></p>
              <p className="mt-3 text-sm text-muted"><T {...m.who} /></p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium group-hover:underline">
                <T bn="খুলুন" en="Open" />
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
              </span>
            </Link>
          ))}
        </div>
      </Container>

      {/* How it works */}
      <Container className="mt-20">
        <Eyebrow><T bn="যেভাবে কাজ করে" en="How it works" /></Eyebrow>
        <ol className="mt-6 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.en} className="bg-paper p-6">
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-ink/20 text-xs tabular">
                <N v={i + 1} />
              </span>
              <p className="mt-5 font-medium"><T bn={s.bn} en={s.en} /></p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted"><T {...s.d} /></p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted">
          <T
            bn="শিকড় একজন মানব পর্যালোচকের জন্য ঝুঁকির সতর্কতা দেয়, আইনি মতামত নয়। জটিল উত্তরাধিকার আইনজীবীর পর্যালোচনায় পাঠানো হয়।"
            en="Shikor gives risk flags for a human reviewer, not legal opinions. Complex succession cases are referred for lawyer review."
          />
        </p>
      </Container>
    </>
  );
}
