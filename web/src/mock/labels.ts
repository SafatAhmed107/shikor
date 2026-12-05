import type { Bi } from "@/lib/i18n";
import type { CaseStatus, DocType, Tone } from "./types";

export const docTypeLabel: Record<DocType, Bi> = {
  deed: { bn: "দলিল", en: "Deed" },
  khatian: { bn: "আরএস খতিয়ান", en: "RS Khatian" },
  mutation: { bn: "নামজারি খতিয়ান", en: "Mutation" },
  tax: { bn: "ভূমি উন্নয়ন কর রসিদ", en: "Tax receipt" },
  warish: { bn: "ওয়ারিশ সনদ", en: "Succession certificate" },
};

export const statusLabel: Record<CaseStatus, Bi> = {
  clean: { bn: "পরিষ্কার", en: "Clean" },
  risk: { bn: "উচ্চ ঝুঁকি", en: "High risk" },
  pledged: { bn: "আগেই বন্ধক", en: "Previously pledged" },
};

export const statusTone: Record<CaseStatus, Tone> = {
  clean: "ok",
  risk: "risk",
  pledged: "risk",
};

export const toneLabel: Record<Tone, Bi> = {
  risk: { bn: "উচ্চ ঝুঁকি", en: "High risk" },
  warn: { bn: "যাচাই করুন", en: "Check" },
  ok: { bn: "মিলেছে", en: "Matched" },
};

export const f = {
  owner: { bn: "মালিক", en: "Owner" },
  father: { bn: "পিতার নাম", en: "Father's name" },
  seller: { bn: "দাতা / বিক্রেতা", en: "Seller" },
  buyer: { bn: "গ্রহীতা / ক্রেতা", en: "Buyer" },
  dag: { bn: "দাগ নং", en: "Dag no." },
  mouza: { bn: "মৌজা", en: "Mouza" },
  area: { bn: "পরিমাণ", en: "Area" },
  date: { bn: "তারিখ", en: "Date" },
  khatian: { bn: "খতিয়ান নং", en: "Khatian no." },
  deedNo: { bn: "দলিল নং", en: "Deed no." },
  share: { bn: "অংশ", en: "Share" },
  heirs: { bn: "ওয়ারিশগণ", en: "Heirs" },
  paidUpTo: { bn: "পরিশোধিত সাল", en: "Paid up to" },
  holder: { bn: "হোল্ডিং মালিক", en: "Holding owner" },
  caseNo: { bn: "নামজারি মামলা", en: "Mutation case" },
  kind: { bn: "দলিলের ধরন", en: "Deed type" },
} satisfies Record<string, Bi>;
