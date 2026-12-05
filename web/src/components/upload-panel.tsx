"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Camera, Check, Loader2, Upload } from "lucide-react";
import { N, T, useT } from "@/lib/i18n";
import { docTypeLabel } from "@/mock/labels";
import type { Case, DocType } from "@/mock/types";
import { DocThumb } from "./doc-thumb";

const fileName: Record<DocType, string> = {
  deed: "dolil_page1.jpg",
  khatian: "rs_khatian.jpg",
  mutation: "namjari_khatian.jpg",
  tax: "dakhila.jpg",
  warish: "warish_sonod.jpg",
};
const fileSize = ["2.1 MB", "1.7 MB", "1.9 MB", "0.9 MB"];

const stages = [
  { bn: "দলিলের ধরন শনাক্ত করা হচ্ছে", en: "Classifying documents" },
  { bn: "বাংলা লেখা পড়া হচ্ছে", en: "Reading Bangla text" },
  { bn: "মালিক, দাগ ও পরিমাণ বের করা হচ্ছে", en: "Extracting owners, dag and area" },
  { bn: "দলিলগুলো পরস্পর মেলানো হচ্ছে", en: "Cross-checking documents" },
];

export function UploadPanel({ c }: { c: Case }) {
  const t = useT();
  const router = useRouter();
  const [dragging, setDragging] = useState(false);
  const [stage, setStage] = useState(-1);

  useEffect(() => {
    if (stage < 0) return;
    if (stage >= stages.length) {
      router.push(`/cases/${c.id}/documents/`);
      return;
    }
    const timer = setTimeout(() => setStage((s) => s + 1), 520);
    return () => clearTimeout(timer);
  }, [stage, c.id, router]);

  const running = stage >= 0;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
      <div>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
          }}
          className={`flex flex-col items-center justify-center rounded-md border border-dashed px-6 py-12 text-center transition-colors ${
            dragging ? "border-ink bg-sheet" : "border-ink/25 bg-sheet/60"
          }`}
        >
          <Upload className="h-6 w-6 text-muted" strokeWidth={1.5} />
          <p className="mt-4 font-medium">
            <T bn="দলিলের ছবি বা পিডিএফ এখানে টেনে আনুন" en="Drag photos or PDFs of the documents here" />
          </p>
          <p className="mt-1 text-sm text-muted">
            <T bn="দলিল, সিএস/এসএ/আরএস/বিএস খতিয়ান, নামজারি, ডিসিআর ও দাখিলা" en="Deed, CS/SA/RS/BS khatians, mutation, DCR and tax receipt" />
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" className="inline-flex items-center gap-2 rounded-md border border-line bg-sheet px-4 py-2 text-sm hover:border-ink/40">
              <Camera className="h-4 w-4" strokeWidth={1.6} />
              <T bn="ছবি তুলুন" en="Take photo" />
            </button>
            <button type="button" className="inline-flex items-center gap-2 rounded-md border border-line bg-sheet px-4 py-2 text-sm hover:border-ink/40">
              <T bn="ফাইল বাছাই করুন" en="Choose files" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex items-baseline justify-between">
          <h3 className="font-medium">
            <T bn="যোগ করা দলিল" en="Added documents" />{" "}
            <span className="text-muted">(<N v={c.docs.length} />)</span>
          </h3>
          <span className="text-xs text-muted"><T bn="নমুনা দলিল · কাল্পনিক" en="Sample documents · fictional" /></span>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {c.docs.map((d, i) => (
            <li key={d.id} className="rise" style={{ animationDelay: `${i * 80}ms` }}>
              <DocThumb type={d.type} className="aspect-[3/4] w-full" />
              <p className="mt-2.5 truncate text-sm">{fileName[d.type]}</p>
              <p className="text-xs text-muted tabular">{fileSize[i]}</p>
            </li>
          ))}
        </ul>
      </div>

      <aside className="h-fit rounded-md border border-line bg-sheet p-6 lg:sticky lg:top-24">
        <h3 className="font-medium"><T bn="বিশ্লেষণ" en="Analysis" /></h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          <T
            bn="শিকড় প্রতিটি দলিলের ধরন শনাক্ত করবে, তথ্য বের করবে এবং দলিলগুলো পরস্পরের সাথে মেলাবে।"
            en="Shikor will classify each document, extract its fields and check the documents against each other."
          />
        </p>
        <ul className="mt-5 space-y-3 text-sm">
          {stages.map((s, i) => {
            const done = stage > i;
            const active = stage === i;
            return (
              <li key={s.en} className={`flex items-center gap-3 ${done || active ? "text-ink" : "text-muted"}`}>
                <span className="flex h-5 w-5 items-center justify-center">
                  {done ? (
                    <Check className="h-4 w-4 text-ok" strokeWidth={2} />
                  ) : active ? (
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-line" />
                  )}
                </span>
                {t(s)}
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          onClick={() => setStage(0)}
          disabled={running}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-black disabled:opacity-80"
        >
          {running ? <T bn="বিশ্লেষণ চলছে…" en="Analysing…" /> : <T bn="দলিল বিশ্লেষণ করুন" en="Analyse documents" />}
          {!running && <ArrowRight className="h-4 w-4" strokeWidth={1.75} />}
        </button>
        <p className="mt-3 text-xs text-muted">
          <T bn="মকআপ: ফলাফল আগে থেকে তৈরি নমুনা তথ্য।" en="Mockup: results are pre-built sample data." />
        </p>
        <div className="mt-5 border-t border-line pt-4 text-xs text-muted">
          {c.docs.map((d) => (
            <span key={d.id} className="mr-3 inline-block">· {t(docTypeLabel[d.type])}</span>
          ))}
        </div>
      </aside>
    </div>
  );
}
