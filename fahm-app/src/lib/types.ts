export type Flag = "conflict" | "costly" | "normal";
export type Lang = "en" | "hi" | "ar";
export type Space = "flat" | "room" | "bed";
export type Lessor = "owner" | "company" | "tenant" | "unsure";

export interface Situation {
  space: Space;
  lessor: Lessor;
  permit: "yes" | "no" | "unsure";
}

export interface Source {
  label: string;
  url: string;
  /** law = text read on the official portal; official = government statement; secondary = lawyer or press */
  kind: "law" | "official" | "secondary";
}

export interface Rule {
  id: string;
  title: string;
  topic: string;
  flag: Flag;
  /** Which letting the rule applies to */
  scope: "any" | "flat" | "shared";
  law: string;
  source: Source;
  settled: string;
  plain: Record<Lang, string>;
  ask: string;
  patterns: RegExp[];
  veto?: RegExp[];
}

export interface Clause {
  id: number;
  ref: string;
  text: string;
  start: number;
  end: number;
}

export interface Finding {
  clauseId: number;
  ruleId: string;
  flag: Flag;
  quote: string;
  /** how the clause was recognised */
  by: "rule" | "model" | "both" | "claude";
  confidence: number;
  /** the self-check found only a weak match */
  weak?: boolean;
  /** closest training example, shown as the reason */
  near?: string;
  /** ids of related law passages found by retrieval */
  related?: string[];
}

export interface Facts {
  annualRent?: number;
  deposit?: number;
  exitMonths?: number;
}

export interface Analysis {
  clauses: Clause[];
  findings: Finding[];
  missing: { id: string; title: string; why: string; ask: string }[];
  unchecked: string[];
  facts: Facts;
}
