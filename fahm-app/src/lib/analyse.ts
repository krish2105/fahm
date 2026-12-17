import type { Analysis, Clause, Facts, Finding, Situation } from "./types.ts";
import { RULES, RULE } from "./rules.ts";
import { ClauseClassifier, type ModelFile } from "./classifier.ts";
import modelJson from "./model.json" with { type: "json" };

/** Chosen from cross-validation on the training clauses only. */
export const CUT_OFF = 0.35;

let clf: ClauseClassifier | null = null;
export const classifier = () => (clf ??= new ClauseClassifier(modelJson as ModelFile));
export const modelFile = modelJson as ModelFile;
export const trainedOn = modelFile.trainedOn;

export const isShared = (s: Situation) => s.space !== "flat";

/** Real contracts are not always numbered. If fewer than three terms are, number every full line. */
export function ensureNumbered(text: string): { text: string; added: boolean } {
  const lines = text.split("\n");
  if (lines.filter((l) => /^\s*\d{1,2}[.)]\s+\S/.test(l)).length >= 3) return { text, added: false };
  let n = 0;
  const out = lines.map((l) => {
    const t = l.trim();
    if (t.length < 25 || /^[^a-z]+$/.test(t) || /^[\w ]{2,28}:\s/.test(t)) return l;
    return `${++n}. ${t}`;
  });
  return n >= 2 ? { text: out.join("\n"), added: true } : { text, added: false };
}

export function splitClauses(text: string): Clause[] {
  const out: Clause[] = [];
  let pos = 0;
  let ref = "";
  for (const line of text.split("\n")) {
    const lead = line.match(/^\s*((?:\d{1,2}|[A-Z])(?:\.\d{1,2})?)[.)]\s+/);
    if (lead) ref = lead[1];
    else if (!line.trim()) ref = "";
    const base = pos + (lead ? lead[0].length : line.length - line.trimStart().length);
    const body = line.slice(base - pos);
    const re = /(?:No\.\s|Art\.\s|[^.;])+[.;]?/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(body))) {
      const t = m[0].trim();
      if (t.length < 12) continue;
      const start = base + m.index + (m[0].length - m[0].trimStart().length);
      out.push({ id: out.length, ref, text: t, start, end: start + t.length });
    }
    pos += line.length + 1;
  }
  return out;
}

export function matchRules(text: string): string[] {
  return RULES.filter((r) => r.patterns.some((p) => p.test(text)) && !r.veto?.some((v) => v.test(text))).map((r) => r.id);
}

/** When two rules fire on one sentence, keep the more specific one. */
const BEATS: Record<string, string[]> = { R30: ["R5"], R16: ["R14"], R18: ["R17"], R21: ["R20"], R6: ["R5"], R12: ["R13"], R30b: ["R27"], R4: ["R27", "R2"], R24: ["R9"], R23: ["R14", "R13"], R3: ["R1"] };

export function labelClause(text: string, use: { rules: boolean; model: boolean } = { rules: true, model: true }) {
  let ids = use.rules ? matchRules(text) : [];
  ids = ids.filter((id) => !ids.some((o) => BEATS[o]?.includes(id)));
  const top = use.model ? classifier().predict(text)[0] : undefined;
  const modelId = top && top.label !== "none" && top.p >= CUT_OFF ? top.label : undefined;
  const result: { ruleId: string; by: Finding["by"]; confidence: number }[] = ids.map((id) => ({
    ruleId: id,
    by: id === modelId ? "both" : "rule",
    confidence: id === modelId ? 0.95 : 0.8,
  }));
  // The same vetoes guard the model, so protective wording is not flagged.
  const vetoed = modelId && RULE[modelId]?.veto?.some((v) => v.test(text));
  if (!ids.length && modelId && !vetoed) result.push({ ruleId: modelId, by: "model", confidence: top!.p });
  return result;
}

const money = (s: string) => Number(s.replace(/[^\d.]/g, ""));
const WORDS: Record<string, number> = { one: 1, two: 2, three: 3, four: 4 };

export function readFacts(text: string): Facts {
  const f: Facts = {};
  const rent = text.match(/annual rent[^.\n]*?aed\s?([\d,]+)/i);
  const monthly = text.match(/monthly rent[^.\n]*?aed\s?([\d,]+)/i);
  if (rent) f.annualRent = money(rent[1]);
  else if (monthly) f.annualRent = money(monthly[1]) * 12;
  const dep = text.match(/deposit[^.\n]*?aed\s?([\d,]+)/i);
  if (dep) f.deposit = money(dep[1]);
  const exit = text.match(/(one|two|three|four|\d)\s+months'?\s+rent/i);
  if (exit) f.exitMonths = WORDS[exit[1].toLowerCase()] ?? Number(exit[1]);
  return f;
}

export function findMissing(text: string, s: Situation): Analysis["missing"] {
  const out: Analysis["missing"] = [];
  const has = (re: RegExp) => re.test(text);
  if (!has(/deposit[^.]*\b(refund|return)\w*[^.]*\b(within|in)\b[^.]*\bdays?/i))
    out.push({ id: "M1", title: "No date for returning your deposit", why: "The law sets no deadline, so your contract should.", ask: "Could we add that the deposit is returned within a set number of days after I move out?" });
  if (!has(/(early|before (the )?(end|expiry))[^.]*(terminat|leav|vacat|exit|penalt)|(terminat|leav|vacat|exit)[^.]*(early|before (the )?(end|expiry))/i))
    out.push({ id: "M2", title: "Nothing about leaving early", why: isShared(s) ? "Lawyers report that shared housing law allows 30 days' notice. Ask for it in writing." : "Without an agreed way out, leaving early is a breach you would have to negotiate.", ask: "Could we add what happens if I need to leave early, with a notice period and a fixed cost?" });
  if (!has(/ejari|shared housing register|register(ed)? (this|the) (contract|lease)/i))
    out.push({ id: "M3", title: "No word on registration", why: "Registration helps you prove your address and file a case.", ask: "Who will register this contract, and by what date?" });
  if (!has(/repair|maintenance|maintain/i))
    out.push({ id: "M4", title: "No word on repairs", why: "The landlord pays by default, but it is safer in writing.", ask: "Could we add that the landlord covers AC, plumbing and structural repairs?" });
  if (isShared(s) && !has(/permit/i))
    out.push({ id: "M5", title: "No shared housing permit number", why: "Shared housing needs a Dubai Municipality permit.", ask: "Could you share the shared housing permit number, its category and the maximum occupancy?" });
  return out;
}

export function analyse(text: string, situation: Situation): Analysis {
  const clauses = splitClauses(text);
  const shared = isShared(situation);
  const findings: Finding[] = [];
  for (const c of clauses) {
    if (!c.ref) continue; // heading and party details
    for (const r of labelClause(c.text)) {
      const rule = RULE[r.ruleId];
      if (!rule || (rule.scope === "flat" && shared) || (rule.scope === "shared" && !shared)) continue;
      findings.push({ clauseId: c.id, ruleId: r.ruleId, flag: rule.flag, quote: c.text, by: r.by, confidence: r.confidence });
    }
  }
  const unchecked = [
    "Whether the Arabic text says the same as the English. The Arabic version prevails.",
    "Whether the person signing really owns the home or may act for the owner.",
    ...(shared ? ["Renewal and eviction rules for shared housing. We could not read the official text of Law No. 4 of 2026."] : ["Whether the rent matches the official rental index for this building."]),
    "Any page, addendum or message you did not add here.",
  ];
  return { clauses, findings, missing: findMissing(text, situation).filter((m) => m.id !== "M2" || !findings.some((f) => f.ruleId === "R14" || f.ruleId === "R16")), unchecked, facts: readFacts(text) };
}
