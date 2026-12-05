/**
 * All data in this file is fictional mock data for the Round 1 static mockup.
 * Case 2 is the canonical "sister's share" demo case used in the pitch deck.
 */
import { f } from "./labels";
import type { Case } from "./types";

/* ------------------------------------------------------------------ */
/* Case 1 — clean plot                                                 */
/* ------------------------------------------------------------------ */
const clean: Case = {
  id: "1",
  code: "SHK-26-0141",
  applicant: { bn: "রফিকুল হাসান", en: "Rafiqul Hasan" },
  purpose: { bn: "এসএমই ঋণ", en: "SME loan" },
  loan: { bn: "৳ ১২,০০,০০০", en: "Tk 12,00,000" },
  mouza: { bn: "বড়ইপাড়া", en: "Boroipara" },
  jl: 112,
  dag: 238,
  survey: "RS",
  khatianNo: 156,
  area: 33,
  received: { bn: "২ ডিসেম্বর ২০২৬", en: "2 Dec 2026" },
  status: "clean",
  docs: [
    {
      id: "deed",
      type: "deed",
      ref: { bn: "সাফ কবলা · ১৮৭৫/২০২০", en: "Sale deed · 1875/2020" },
      confidence: 0.98,
      fields: [
        { label: f.seller, value: { bn: "সিরাজুল ইসলাম", en: "Sirajul Islam" } },
        { label: f.buyer, value: { bn: "রফিকুল হাসান, পিতা মতিউর রহমান", en: "Rafiqul Hasan, s/o Motiur Rahman" } },
        { label: f.dag, value: { bn: "২৩৮", en: "238" } },
        { label: f.area, value: { bn: "৩৩ শতাংশ", en: "33 decimals" } },
        { label: f.date, value: { bn: "৯ ফেব্রুয়ারি ২০২০", en: "9 Feb 2020" } },
      ],
    },
    {
      id: "khatian",
      type: "khatian",
      ref: { bn: "আরএস খতিয়ান নং ১৫৬", en: "RS khatian no. 156" },
      confidence: 0.97,
      fields: [
        { label: f.owner, value: { bn: "সিরাজুল ইসলাম", en: "Sirajul Islam" } },
        { label: f.father, value: { bn: "মৃত আকবর আলী", en: "Late Akbar Ali" } },
        { label: f.mouza, value: { bn: "বড়ইপাড়া, জেএল ১১২", en: "Boroipara, JL 112" } },
        { label: f.dag, value: { bn: "২৩৮", en: "238" } },
        { label: f.area, value: { bn: "৩৩ শতাংশ", en: "33 decimals" } },
      ],
    },
    {
      id: "mutation",
      type: "mutation",
      ref: { bn: "নামজারি খতিয়ান নং ১০৪৩", en: "Mutation khatian no. 1043" },
      confidence: 0.96,
      fields: [
        { label: f.owner, value: { bn: "রফিকুল হাসান", en: "Rafiqul Hasan" } },
        { label: f.father, value: { bn: "মতিউর রহমান", en: "Motiur Rahman" } },
        { label: f.caseNo, value: { bn: "২২১৪/২০২১", en: "2214/2021" } },
        { label: f.dag, value: { bn: "২৩৮", en: "238" } },
        { label: f.area, value: { bn: "৩৩ শতাংশ", en: "33 decimals" } },
      ],
    },
    {
      id: "tax",
      type: "tax",
      ref: { bn: "দাখিলা · ১৪৩৩ বঙ্গাব্দ", en: "Dakhila · 1433 BS" },
      confidence: 0.95,
      fields: [
        { label: f.holder, value: { bn: "রফিকুল হাসান", en: "Rafiqul Hasan" } },
        { label: f.khatian, value: { bn: "১০৪৩", en: "1043" } },
        { label: f.paidUpTo, value: { bn: "১৪৩৩ বঙ্গাব্দ", en: "1433 BS" } },
        { label: f.date, value: { bn: "১৪ জুলাই ২০২৬", en: "14 Jul 2026" } },
      ],
    },
  ],
  chain: {
    focus: "rafiq",
    nodes: [
      { id: "siraj", kind: "owner", label: { bn: "সিরাজুল ইসলাম", en: "Sirajul Islam" }, sub: { bn: "আরএস · ৩৩ শতাংশ", en: "RS owner · 33 dec" }, x: 95, y: 200, docId: "khatian" },
      { id: "deed", kind: "deed", label: { bn: "সাফ কবলা দলিল", en: "Sale deed" }, sub: { bn: "২০২০ · ৩৩ শতাংশ", en: "2020 · 33 dec" }, x: 300, y: 200, docId: "deed", tone: "ok" },
      { id: "rafiq", kind: "person", label: { bn: "রফিকুল হাসান", en: "Rafiqul Hasan" }, sub: { bn: "মালিক · ঋণগ্রহীতা", en: "Owner · borrower" }, x: 510, y: 200, docId: "deed", tone: "ok", note: { bn: "দলিলের ক্রেতা, নামজারি ও দাখিলার মালিক একই ব্যক্তি।", en: "Deed buyer, mutation owner and tax payer are the same person." } },
      { id: "mut", kind: "record", label: { bn: "নামজারি ২০২১", en: "Mutation 2021" }, sub: { bn: "খতিয়ান ১০৪৩", en: "Khatian 1043" }, x: 715, y: 110, docId: "mutation", tone: "ok" },
      { id: "tax", kind: "record", label: { bn: "দাখিলা ১৪৩৩", en: "Tax 1433 BS" }, sub: { bn: "কর পরিশোধিত", en: "Tax paid" }, x: 715, y: 290, docId: "tax", tone: "ok" },
      { id: "bank", kind: "bank", label: { bn: "আপনার ব্যাংক", en: "Your bank" }, sub: { bn: "জামানত প্রস্তাব", en: "Collateral offered" }, x: 905, y: 200 },
    ],
    edges: [
      { from: "siraj", to: "deed", label: { bn: "বিক্রয়", en: "sale" } },
      { from: "deed", to: "rafiq" },
      { from: "rafiq", to: "mut", label: { bn: "নামজারি", en: "mutation" } },
      { from: "rafiq", to: "tax" },
      { from: "rafiq", to: "bank", dashed: true },
    ],
  },
  noInheritance: {
    bn: "এই মালিকানা শৃঙ্খলে কোনো উত্তরাধিকার নেই। জমিটি ২০২০ সালের সাফ কবলা দলিলে কেনা, তাই ফারায়েজ হিসাবের প্রয়োজন নেই।",
    en: "There is no inheritance in this chain. The plot was bought by sale deed in 2020, so no Faraiz calculation is needed.",
  },
  verdict: {
    tone: "ok",
    title: { bn: "পরিষ্কার", en: "Clean" },
    summary: {
      bn: "চারটি দলিলের মধ্যে কোনো অসংগতি পাওয়া যায়নি।",
      en: "No contradictions were found across the four documents.",
    },
  },
  findings: [
    {
      tone: "ok",
      title: { bn: "মালিকানা শৃঙ্খল সম্পূর্ণ", en: "Chain complete" },
      bn: "দলিলের বিক্রেতা আরএস খতিয়ানের রেকর্ডীয় মালিক।",
      en: "The seller on the deed is the recorded owner in the RS khatian.",
      docId: "khatian",
      snippet: { before: "মালিক: ", mark: "সিরাজুল ইসলাম", after: ", পিতা মৃত আকবর আলী — অংশ ১.০০" },
    },
    {
      tone: "ok",
      title: { bn: "নামজারি সম্পন্ন", en: "Mutation done" },
      bn: "ঋণগ্রহীতার নামে নামজারি খতিয়ান আছে।",
      en: "A mutation khatian exists in the borrower's name.",
      docId: "mutation",
      snippet: { before: "নামজারি খতিয়ান ১০৪৩ — মালিক: ", mark: "রফিকুল হাসান", after: ", পিতা মতিউর রহমান" },
    },
    {
      tone: "ok",
      title: { bn: "কর পরিশোধিত", en: "Tax paid" },
      bn: "১৪৩৩ বঙ্গাব্দ পর্যন্ত ভূমি উন্নয়ন কর পরিশোধিত।",
      en: "Land development tax is paid up to 1433 BS.",
      docId: "tax",
      snippet: { before: "পরিশোধিত সাল: ", mark: "১৪৩৩ বঙ্গাব্দ", after: " · বকেয়া: নাই" },
    },
    {
      tone: "ok",
      title: { bn: "পরিমাণ মিলেছে", en: "Area agrees" },
      bn: "সব দলিলে দাগ ২৩৮-এর পরিমাণ ৩৩ শতাংশ।",
      en: "All documents give 33 decimals for dag 238.",
      docId: "deed",
      snippet: { before: "দাগ নং ২৩৮ হইতে ", mark: "৩৩ (তেত্রিশ) শতাংশ", after: " জমি বিক্রয় করিলাম।" },
    },
  ],
  recommendation: {
    bn: "কোনো অসংগতি নেই। স্বাভাবিক আইনি যাচাই শেষে জামানত গ্রহণ করা যেতে পারে।",
    en: "No contradictions found. The plot can proceed to standard legal vetting as collateral.",
  },
};

/* ------------------------------------------------------------------ */
/* Case 2 — the sister's share (canonical demo case)                   */
/* ------------------------------------------------------------------ */
const sistersShare: Case = {
  id: "2",
  code: "SHK-26-0142",
  applicant: { bn: "হাবিবুর রহমান", en: "Habibur Rahman" },
  purpose: { bn: "গৃহ নির্মাণ ঋণ", en: "Home construction loan" },
  loan: { bn: "৳ ২৫,০০,০০০", en: "Tk 25,00,000" },
  mouza: { bn: "শিমুলতলী", en: "Shimultoli" },
  jl: 47,
  dag: 412,
  survey: "RS",
  khatianNo: 88,
  area: 60,
  received: { bn: "৩ ডিসেম্বর ২০২৬", en: "3 Dec 2026" },
  status: "risk",
  docs: [
    {
      id: "deed",
      type: "deed",
      ref: { bn: "সাফ কবলা · ৩১২৭/২০২৫", en: "Sale deed · 3127/2025" },
      confidence: 0.98,
      fields: [
        { label: f.seller, value: { bn: "মোঃ জামাল উদ্দিন", en: "Md. Jamal Uddin" } },
        { label: f.buyer, value: { bn: "হাবিবুর রহমান", en: "Habibur Rahman" } },
        { label: f.dag, value: { bn: "৪১২", en: "412" } },
        { label: f.area, value: { bn: "৪০ শতাংশ", en: "40 decimals" }, tone: "risk" },
        { label: f.date, value: { bn: "১২ মার্চ ২০২৫", en: "12 Mar 2025" } },
      ],
    },
    {
      id: "khatian",
      type: "khatian",
      ref: { bn: "আরএস খতিয়ান নং ৮৮", en: "RS khatian no. 88" },
      confidence: 0.97,
      fields: [
        { label: f.owner, value: { bn: "আব্দুল করিম", en: "Abdul Karim" } },
        { label: f.father, value: { bn: "মৃত ইউসুফ আলী", en: "Late Yusuf Ali" } },
        { label: f.mouza, value: { bn: "শিমুলতলী, জেএল ৪৭", en: "Shimultoli, JL 47" } },
        { label: f.dag, value: { bn: "৪১২", en: "412" } },
        { label: f.area, value: { bn: "৬০ শতাংশ", en: "60 decimals" } },
      ],
    },
    {
      id: "warish",
      type: "warish",
      ref: { bn: "ওয়ারিশ সনদ · ২০২০", en: "Succession certificate · 2020" },
      confidence: 0.94,
      fields: [
        { label: { bn: "মৃত ব্যক্তি", en: "Deceased" }, value: { bn: "আব্দুল করিম (মৃত্যু ২০১৯)", en: "Abdul Karim (died 2019)" } },
        { label: f.heirs, value: { bn: "রহিমা খাতুন (স্ত্রী)", en: "Rahima Khatun (wife)" } },
        { label: { bn: "", en: "" }, value: { bn: "জামাল উদ্দিন (পুত্র)", en: "Jamal Uddin (son)" } },
        { label: { bn: "", en: "" }, value: { bn: "কামাল উদ্দিন (পুত্র)", en: "Kamal Uddin (son)" } },
        { label: { bn: "", en: "" }, value: { bn: "সালমা আক্তার (কন্যা)", en: "Salma Akter (daughter)" } },
      ],
    },
    {
      id: "tax",
      type: "tax",
      ref: { bn: "দাখিলা · ১৪৩২ বঙ্গাব্দ", en: "Dakhila · 1432 BS" },
      confidence: 0.95,
      fields: [
        { label: f.holder, value: { bn: "আব্দুল করিম (মৃত) গং", en: "Abdul Karim (dec.) and others" } },
        { label: f.khatian, value: { bn: "৮৮", en: "88" } },
        { label: f.paidUpTo, value: { bn: "১৪৩২ বঙ্গাব্দ", en: "1432 BS" } },
        { label: f.date, value: { bn: "৫ মে ২০২৫", en: "5 May 2025" } },
      ],
    },
  ],
  chain: {
    focus: "jamal",
    nodes: [
      { id: "karim", kind: "owner", label: { bn: "আব্দুল করিম", en: "Abdul Karim" }, sub: { bn: "আরএস · ৬০ শতাংশ", en: "RS owner · 60 dec" }, x: 95, y: 220, docId: "khatian", note: { bn: "২০১৯ সালে মৃত্যু। চারজন ওয়ারিশ রেখে যান।", en: "Died 2019, leaving four heirs." } },
      { id: "rahima", kind: "heir", label: { bn: "রহিমা খাতুন", en: "Rahima Khatun" }, sub: { bn: "স্ত্রী · ৭.৫ শতাংশ", en: "Wife · 7.5 dec" }, x: 300, y: 55, docId: "warish" },
      { id: "jamal", kind: "heir", label: { bn: "জামাল উদ্দিন", en: "Jamal Uddin" }, sub: { bn: "পুত্র · ২১ শতাংশ", en: "Son · 21 dec" }, x: 300, y: 165, docId: "warish", tone: "risk", note: { bn: "উত্তরাধিকার সূত্রে ২১ শতাংশের মালিক, কিন্তু ৪০ শতাংশ বিক্রি করেছেন।", en: "Inherited 21 decimals but sold 40." } },
      { id: "kamal", kind: "heir", label: { bn: "কামাল উদ্দিন", en: "Kamal Uddin" }, sub: { bn: "পুত্র · ২১ শতাংশ", en: "Son · 21 dec" }, x: 300, y: 275, docId: "warish" },
      { id: "salma", kind: "heir", label: { bn: "সালমা আক্তার", en: "Salma Akter" }, sub: { bn: "কন্যা · ১০.৫ শতাংশ", en: "Daughter · 10.5 dec" }, x: 300, y: 385, docId: "warish", tone: "warn", note: { bn: "তাঁর অংশের সম্মতি ছাড়াই জমি বিক্রি হয়েছে।", en: "Land was sold without her consent to her share." } },
      { id: "deed", kind: "deed", label: { bn: "সাফ কবলা দলিল", en: "Sale deed" }, sub: { bn: "২০২৫ · ৪০ শতাংশ", en: "2025 · 40 dec" }, x: 510, y: 165, docId: "deed", tone: "risk", badge: { bn: "+১৯ শতাংশ", en: "+19 dec" }, note: { bn: "দলিল নং ৩১২৭/২০২৫। বিক্রেতার অংশের চেয়ে ১৯ শতাংশ বেশি।", en: "Deed 3127/2025. 19 decimals more than the seller's share." } },
      { id: "buyer", kind: "person", label: { bn: "হাবিবুর রহমান", en: "Habibur Rahman" }, sub: { bn: "ক্রেতা · ঋণগ্রহীতা", en: "Buyer · borrower" }, x: 715, y: 165, docId: "deed" },
      { id: "bank", kind: "bank", label: { bn: "আপনার ব্যাংক", en: "Your bank" }, sub: { bn: "জামানত প্রস্তাব", en: "Collateral offered" }, x: 905, y: 165 },
    ],
    edges: [
      { from: "karim", to: "rahima", label: { bn: "১/৮", en: "1/8" } },
      { from: "karim", to: "jamal", label: { bn: "৭/২০", en: "7/20" } },
      { from: "karim", to: "kamal", label: { bn: "৭/২০", en: "7/20" } },
      { from: "karim", to: "salma", label: { bn: "৭/৪০", en: "7/40" } },
      { from: "jamal", to: "deed", tone: "risk" },
      { from: "salma", to: "deed", tone: "warn", dashed: true },
      { from: "deed", to: "buyer" },
      { from: "buyer", to: "bank", dashed: true },
    ],
  },
  inheritance: {
    deceased: { bn: "আব্দুল করিম", en: "Abdul Karim" },
    died: { bn: "২০১৯", en: "2019" },
    total: 60,
    heirs: [
      { name: { bn: "রহিমা খাতুন", en: "Rahima Khatun" }, relation: { bn: "স্ত্রী", en: "Wife" }, rule: { bn: "স্ত্রী, সন্তান থাকলে ১/৮", en: "Wife, 1/8 with children" }, fraction: { bn: "১/৮", en: "1/8" }, decimals: 7.5 },
      { name: { bn: "জামাল উদ্দিন", en: "Jamal Uddin" }, relation: { bn: "পুত্র", en: "Son" }, rule: { bn: "অবশিষ্টাংশ, পুত্র = ২ × কন্যা", en: "Residue, son = 2 × daughter" }, fraction: { bn: "৭/২০", en: "7/20" }, decimals: 21, transferred: 40 },
      { name: { bn: "কামাল উদ্দিন", en: "Kamal Uddin" }, relation: { bn: "পুত্র", en: "Son" }, rule: { bn: "অবশিষ্টাংশ, পুত্র = ২ × কন্যা", en: "Residue, son = 2 × daughter" }, fraction: { bn: "৭/২০", en: "7/20" }, decimals: 21, transferred: 0 },
      { name: { bn: "সালমা আক্তার", en: "Salma Akter" }, relation: { bn: "কন্যা", en: "Daughter" }, rule: { bn: "অবশিষ্টাংশ, কন্যা = পুত্রের অর্ধেক", en: "Residue, daughter = half a son" }, fraction: { bn: "৭/৪০", en: "7/40" }, decimals: 10.5, transferred: 0 },
    ],
  },
  verdict: {
    tone: "risk",
    title: { bn: "উচ্চ ঝুঁকি", en: "High risk" },
    summary: {
      bn: "বিক্রেতা তাঁর উত্তরাধিকার অংশের চেয়ে ১৯ শতাংশ বেশি জমি বিক্রি করেছেন।",
      en: "The seller sold 19 decimals more than his inherited share.",
    },
  },
  findings: [
    {
      tone: "risk",
      title: { bn: "অংশের বেশি বিক্রি", en: "Share exceeded" },
      bn: "জামাল ৪০ শতাংশ বিক্রি করেছেন, কিন্তু তাঁর অংশ ২১ শতাংশ",
      en: "Jamal sold 19 decimals more than he inherited, including Salma's share.",
      docId: "deed",
      snippet: { before: "দাতা মোঃ জামাল উদ্দিন, দাগ নং ৪১২ হইতে ", mark: "৪০ (চল্লিশ) শতাংশ", after: " জমি সাফ কবলা মূলে বিক্রয় করিলাম।" },
      next: { bn: "সকল ওয়ারিশের নিবন্ধিত সম্মতি বা বণ্টননামা সংগ্রহ করুন।", en: "Collect all heirs' registered consent or a partition deed." },
    },
    {
      tone: "warn",
      title: { bn: "নামজারি নেই", en: "Mutation missing" },
      bn: "জামালের নামে নামজারি পাওয়া যায়নি",
      en: "No mutation record in the seller's name.",
      docId: "khatian",
      snippet: { before: "মালিক: ", mark: "আব্দুল করিম", after: ", পিতা মৃত ইউসুফ আলী — অংশ ১.০০" },
      next: { bn: "বিক্রেতার নামজারি খতিয়ান ও ডিসিআর চেয়ে নিন।", en: "Ask for the seller's mutation khatian and DCR." },
    },
    {
      tone: "ok",
      title: { bn: "নাম মিলেছে", en: "Name matched" },
      bn: "বিক্রেতার নাম রেকর্ডের সাথে মিলেছে",
      en: "The seller's name matches the land record (“মোঃ জামাল উদ্দিন” ≈ “জামাল উদ্দিন, পিতা আব্দুল করিম”).",
      docId: "warish",
      snippet: { before: "ওয়ারিশ: ", mark: "জামাল উদ্দিন, পিতা আব্দুল করিম", after: " (পুত্র)" },
    },
    {
      tone: "ok",
      title: { bn: "দাগ ও মৌজা মিলেছে", en: "Plot details agree" },
      bn: "সব দলিলে দাগ ৪১২, মৌজা শিমুলতলী (জেএল ৪৭)।",
      en: "All documents refer to dag 412, Mouza Shimultoli (JL 47).",
      docId: "khatian",
      snippet: { before: "মৌজা: শিমুলতলী, জেএল নং ৪৭ · ", mark: "দাগ নং ৪১২", after: " · পরিমাণ ৬০ শতাংশ" },
    },
  ],
  recommendation: {
    bn: "অন্যান্য ওয়ারিশদের নিবন্ধিত সম্মতি ছাড়া এই জমি জামানত হিসেবে গ্রহণ করবেন না।",
    en: "Do not accept as collateral without the other heirs' registered consent.",
  },
};

/* ------------------------------------------------------------------ */
/* Case 3 — double pledge (seen by Bank B)                             */
/* ------------------------------------------------------------------ */
const doublePledge: Case = {
  id: "3",
  code: "SHK-26-0143",
  applicant: { bn: "নাসিমা আক্তার", en: "Nasima Akter" },
  purpose: { bn: "ক্ষুদ্র ব্যবসা ঋণ", en: "Small business loan" },
  loan: { bn: "৳ ৮,০০,০০০", en: "Tk 8,00,000" },
  mouza: { bn: "কাঁঠালতলী", en: "Kathaltoli" },
  jl: 89,
  dag: 517,
  survey: "RS",
  khatianNo: 302,
  area: 25,
  received: { bn: "৪ ডিসেম্বর ২০২৬", en: "4 Dec 2026" },
  status: "pledged",
  docs: [
    {
      id: "deed",
      type: "deed",
      ref: { bn: "হেবা দলিল · ৯৪২/২০১৮", en: "Gift deed · 942/2018" },
      confidence: 0.97,
      fields: [
        { label: f.kind, value: { bn: "হেবা (দান)", en: "Heba (gift)" } },
        { label: f.seller, value: { bn: "আব্দুল লতিফ", en: "Abdul Latif" } },
        { label: f.buyer, value: { bn: "নাসিমা আক্তার, পিতা আব্দুল লতিফ", en: "Nasima Akter, d/o Abdul Latif" } },
        { label: f.dag, value: { bn: "৫১৭", en: "517" } },
        { label: f.area, value: { bn: "২৫ শতাংশ", en: "25 decimals" } },
      ],
    },
    {
      id: "khatian",
      type: "khatian",
      ref: { bn: "আরএস খতিয়ান নং ৩০২", en: "RS khatian no. 302" },
      confidence: 0.97,
      fields: [
        { label: f.owner, value: { bn: "আব্দুল লতিফ", en: "Abdul Latif" } },
        { label: f.father, value: { bn: "মৃত সোহরাব হোসেন", en: "Late Sohrab Hossain" } },
        { label: f.mouza, value: { bn: "কাঁঠালতলী, জেএল ৮৯", en: "Kathaltoli, JL 89" } },
        { label: f.dag, value: { bn: "৫১৭", en: "517" } },
        { label: f.area, value: { bn: "২৫ শতাংশ", en: "25 decimals" } },
      ],
    },
    {
      id: "mutation",
      type: "mutation",
      ref: { bn: "নামজারি খতিয়ান নং ৮১১", en: "Mutation khatian no. 811" },
      confidence: 0.96,
      fields: [
        { label: f.owner, value: { bn: "নাসিমা আক্তার", en: "Nasima Akter" } },
        { label: f.father, value: { bn: "আব্দুল লতিফ", en: "Abdul Latif" } },
        { label: f.caseNo, value: { bn: "৬৫৭/২০১৯", en: "657/2019" } },
        { label: f.dag, value: { bn: "৫১৭", en: "517" } },
        { label: f.area, value: { bn: "২৫ শতাংশ", en: "25 decimals" } },
      ],
    },
    {
      id: "tax",
      type: "tax",
      ref: { bn: "দাখিলা · ১৪৩৩ বঙ্গাব্দ", en: "Dakhila · 1433 BS" },
      confidence: 0.95,
      fields: [
        { label: f.holder, value: { bn: "নাসিমা আক্তার", en: "Nasima Akter" } },
        { label: f.khatian, value: { bn: "৮১১", en: "811" } },
        { label: f.paidUpTo, value: { bn: "১৪৩৩ বঙ্গাব্দ", en: "1433 BS" } },
        { label: f.date, value: { bn: "২ আগস্ট ২০২৬", en: "2 Aug 2026" } },
      ],
    },
  ],
  chain: {
    focus: "register",
    nodes: [
      { id: "latif", kind: "owner", label: { bn: "আব্দুল লতিফ", en: "Abdul Latif" }, sub: { bn: "আরএস · ২৫ শতাংশ", en: "RS owner · 25 dec" }, x: 95, y: 150, docId: "khatian" },
      { id: "deed", kind: "deed", label: { bn: "হেবা দলিল", en: "Gift deed" }, sub: { bn: "২০১৮ · ২৫ শতাংশ", en: "2018 · 25 dec" }, x: 300, y: 150, docId: "deed", tone: "ok" },
      { id: "nasima", kind: "person", label: { bn: "নাসিমা আক্তার", en: "Nasima Akter" }, sub: { bn: "মালিক · ঋণগ্রহীতা", en: "Owner · borrower" }, x: 510, y: 150, docId: "mutation", tone: "ok" },
      { id: "mut", kind: "record", label: { bn: "নামজারি ২০১৯", en: "Mutation 2019" }, sub: { bn: "খতিয়ান ৮১১", en: "Khatian 811" }, x: 715, y: 60, docId: "mutation", tone: "ok" },
      { id: "bank", kind: "bank", label: { bn: "আপনার ব্যাংক", en: "Your bank" }, sub: { bn: "ব্যাংক খ · জামানত", en: "Bank B · collateral" }, x: 905, y: 150 },
      { id: "register", kind: "register", label: { bn: "বন্ধক রেজিস্টার", en: "Pledge register" }, sub: { bn: "বন্ধক · ১৪ আগস্ট ২০২৬", en: "Pledged · 14 Aug 2026" }, x: 715, y: 330, tone: "risk", badge: { bn: "আগেই বন্ধক", en: "Already pledged" }, note: { bn: "এই দাগ অন্য একটি সদস্য প্রতিষ্ঠানে বন্ধক হিসেবে নিবন্ধিত। প্রতিষ্ঠান ও ঋণগ্রহীতার পরিচয় গোপন রাখা হয়েছে।", en: "This plot is registered as pledged with another member lender. The lender and borrower are not revealed." } },
    ],
    edges: [
      { from: "latif", to: "deed", label: { bn: "হেবা", en: "gift" } },
      { from: "deed", to: "nasima" },
      { from: "nasima", to: "mut", label: { bn: "নামজারি", en: "mutation" } },
      { from: "nasima", to: "bank", dashed: true },
      { from: "nasima", to: "register", tone: "risk", label: { bn: "একই দাগ", en: "same plot" } },
      { from: "register", to: "bank", tone: "risk", dashed: true },
    ],
  },
  noInheritance: {
    bn: "এই মালিকানা শৃঙ্খলে কোনো উত্তরাধিকার নেই। জমিটি ২০১৮ সালে পিতার কাছ থেকে হেবা (দান) মূলে প্রাপ্ত, তাই ফারায়েজ হিসাবের প্রয়োজন নেই।",
    en: "There is no inheritance in this chain. The plot was received from her father by heba (gift) in 2018, so no Faraiz calculation is needed.",
  },
  verdict: {
    tone: "risk",
    title: { bn: "আগেই বন্ধক", en: "Previously pledged" },
    summary: {
      bn: "দলিলগুলো পরস্পর সংগতিপূর্ণ, কিন্তু এই জমি অন্য প্রতিষ্ঠানে আগেই বন্ধক।",
      en: "The documents agree with each other, but this plot is already pledged with another lender.",
    },
  },
  findings: [
    {
      tone: "risk",
      title: { bn: "আগেই বন্ধক", en: "Previously pledged" },
      bn: "এই জমি শেয়ার্ড রেজিস্টারে ১৪ আগস্ট ২০২৬ থেকে বন্ধক হিসেবে নিবন্ধিত",
      en: "This plot has been registered as pledged in the shared register since 14 Aug 2026.",
      source: { bn: "শেয়ার্ড বন্ধক রেজিস্টার", en: "Shared pledge register" },
      snippet: { before: "RS · JL 89 · দাগ 517 → ", mark: "সক্রিয় বন্ধক · ১৪-০৮-২০২৬", after: " · প্রতিষ্ঠান: গোপন" },
      next: { bn: "বিদ্যমান বন্ধক মুক্তির প্রমাণ ছাড়া এগোবেন না; কনসোর্টিয়ামের সাথে যোগাযোগ করুন।", en: "Do not proceed without proof the existing pledge is released; contact the consortium." },
    },
    {
      tone: "ok",
      title: { bn: "মালিকানা শৃঙ্খল সম্পূর্ণ", en: "Chain complete" },
      bn: "হেবা দলিলের দাতা আরএস খতিয়ানের রেকর্ডীয় মালিক।",
      en: "The donor on the gift deed is the recorded owner in the RS khatian.",
      docId: "khatian",
      snippet: { before: "মালিক: ", mark: "আব্দুল লতিফ", after: ", পিতা মৃত সোহরাব হোসেন — অংশ ১.০০" },
    },
    {
      tone: "ok",
      title: { bn: "নামজারি সম্পন্ন", en: "Mutation done" },
      bn: "ঋণগ্রহীতার নামে নামজারি খতিয়ান আছে।",
      en: "A mutation khatian exists in the borrower's name.",
      docId: "mutation",
      snippet: { before: "নামজারি খতিয়ান ৮১১ — মালিক: ", mark: "নাসিমা আক্তার", after: ", পিতা আব্দুল লতিফ" },
    },
    {
      tone: "ok",
      title: { bn: "কর পরিশোধিত", en: "Tax paid" },
      bn: "১৪৩৩ বঙ্গাব্দ পর্যন্ত ভূমি উন্নয়ন কর পরিশোধিত।",
      en: "Land development tax is paid up to 1433 BS.",
      docId: "tax",
      snippet: { before: "পরিশোধিত সাল: ", mark: "১৪৩৩ বঙ্গাব্দ", after: " · বকেয়া: নাই" },
    },
  ],
  recommendation: {
    bn: "বিদ্যমান বন্ধক মুক্ত না হওয়া পর্যন্ত এই জমি জামানত হিসেবে গ্রহণ করবেন না।",
    en: "Do not accept as collateral until the existing pledge is released.",
  },
  pledge: {
    plotKey: { bn: "আরএস জরিপ · জেএল ৮৯ · দাগ ৫১৭", en: "RS survey · JL 89 · Dag 517" },
    pledgedOn: { bn: "১৪ আগস্ট ২০২৬", en: "14 Aug 2026" },
    status: { bn: "সক্রিয়", en: "Active" },
    keyedHash: "7f3a9c2e…d41b08c9",
  },
};

export const cases: Case[] = [clean, sistersShare, doublePledge];

export function getCase(id: string): Case {
  const c = cases.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown case ${id}`);
  return c;
}

export const caseParams = () => cases.map((c) => ({ id: c.id }));
