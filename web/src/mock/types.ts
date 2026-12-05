import type { Bi } from "@/lib/i18n";

export type Tone = "risk" | "warn" | "ok";
export type CaseStatus = "clean" | "risk" | "pledged";
export type DocType = "deed" | "khatian" | "mutation" | "tax" | "warish";

export type Field = { label: Bi; value: Bi; tone?: Tone };

export type Doc = {
  id: string;
  type: DocType;
  /** Short reference printed on the document, e.g. deed number. */
  ref: Bi;
  confidence: number;
  fields: Field[];
};

export type ChainNodeKind = "owner" | "heir" | "deed" | "person" | "record" | "bank" | "register";

export type ChainNode = {
  id: string;
  kind: ChainNodeKind;
  label: Bi;
  sub: Bi;
  /** Centre position on a 1000 × 440 canvas. */
  x: number;
  y: number;
  tone?: Tone;
  badge?: Bi;
  docId?: string;
  note?: Bi;
};

export type ChainEdge = { from: string; to: string; label?: Bi; tone?: Tone; dashed?: boolean };

export type Heir = {
  name: Bi;
  relation: Bi;
  rule: Bi;
  fraction: Bi;
  decimals: number;
  transferred?: number;
};

export type Snippet = { before: string; mark: string; after: string };

export type Finding = {
  tone: Tone;
  title: Bi;
  bn: string;
  en: string;
  docId?: string;
  /** Used when the source is not an uploaded document (e.g. the pledge register). */
  source?: Bi;
  snippet: Snippet;
  next?: Bi;
};

export type Pledge = {
  plotKey: Bi;
  pledgedOn: Bi;
  status: Bi;
  keyedHash: string;
};

export type Case = {
  id: string;
  code: string;
  applicant: Bi;
  purpose: Bi;
  loan: Bi;
  mouza: Bi;
  jl: number;
  dag: number;
  survey: string;
  khatianNo: number;
  area: number;
  received: Bi;
  status: CaseStatus;
  docs: Doc[];
  chain: { nodes: ChainNode[]; edges: ChainEdge[]; focus: string };
  inheritance?: { deceased: Bi; died: Bi; total: number; heirs: Heir[] };
  noInheritance?: Bi;
  verdict: { tone: Tone; title: Bi; summary: Bi };
  findings: Finding[];
  recommendation: Bi;
  pledge?: Pledge;
};
