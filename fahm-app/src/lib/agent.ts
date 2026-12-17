import type { Analysis, Finding, Situation } from "./types.ts";
import { ensureNumbered, findMissing, isShared, labelClause, matchRules, readFacts, splitClauses } from "./analyse.ts";
import { RULE } from "./rules.ts";
import { maskPersonal } from "./mask.ts";
import { nearest } from "./knn.ts";
import { retrieve } from "./retrieve.ts";
import { checkSums, type SumIssue } from "./sums.ts";
import { buildQuiz } from "./quiz.ts";

export interface Step { tool: string; why: string; result: string; ms: number; status: "ok" | "warn" | "skip" | "stop" }
export interface AgentRun { text: string; analysis: Analysis; sums: SumIssue[]; steps: Step[]; hidden: { kind: string; count: number }[]; numbered: boolean; looksShared: boolean }

/** What the agent may never do, whatever it finds. Shown to the user and enforced in code. */
export const LIMITS = ["Tell you a contract is safe to sign", "Send anything to the landlord", "Store or upload your contract in standard mode", "Give advice on your own legal case"];

const SHARED_WORDS = /\bbed ?space\b|\broom agreement\b|\bmain tenant\b|\boccupant\b|\brents? (one|a) room\b|shared with \w+ other/i;
const now = () => (typeof performance !== "undefined" ? performance.now() : Date.now());
const s = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;

/**
 * A small agent loop. A fixed planner chooses the next tool from what the last tool found, runs it, records the
 * result and decides whether to continue. The classifier and the retrieval step are the learned parts; the planner
 * is ordinary code. It always ends by handing the decision to the person.
 */
export function runAgent(raw: string, situation: Situation): AgentRun {
  const steps: Step[] = [];
  const run = <T,>(tool: string, why: string, fn: () => { value: T; result: string; status?: Step["status"] }): T => {
    const t = now(), r = fn();
    steps.push({ tool, why, result: r.result, ms: Math.max(0, now() - t), status: r.status ?? "ok" });
    return r.value;
  };
  const skip = (tool: string, why: string) => steps.push({ tool, why, result: "Not needed for this contract", ms: 0, status: "skip" });
  const shared = isShared(situation);

  const masked = run("Hide personal details", "Nothing should be checked before names and ID numbers are hidden.", () => {
    const m = maskPersonal(raw), n = m.hidden.reduce((a, h) => a + h.count, 0);
    return { value: m, result: n ? `Hid ${s(n, "detail")}: ${m.hidden.map((h) => h.kind).join(", ")}` : "Found nothing to hide. Please check yourself." };
  });

  const numbered = run("Read the layout", "Each term has to be checked on its own.", () => {
    const e = ensureNumbered(masked.text), clauses = splitClauses(e.text), n = new Set(clauses.filter((c) => c.ref).map((c) => c.ref)).size;
    return { value: { ...e, clauses }, result: `${s(n, "numbered term")}${e.added ? ". The terms were not numbered, so I numbered each line" : ""}`, status: n ? "ok" : "warn" };
  });
  const { clauses } = numbered, text = numbered.text;

  const looksShared = run("Check the kind of letting", "Rooms and bed spaces follow a different law from whole homes.", () => {
    const hit = SHARED_WORDS.test(text);
    if (hit && !shared) return { value: true, result: "This reads like a room or bed space agreement, but you chose a whole home. Please confirm.", status: "warn" as const };
    return { value: hit, result: shared ? "Applying shared housing rules, Law No. 4 of 2026" : "Applying the rules for whole homes" };
  });

  const inScope = (id: string) => { const sc = RULE[id]?.scope; return sc === "any" || sc === (shared ? "shared" : "flat"); };
  const body = clauses.filter((c) => c.ref);
  const byRule = run("Match the rule base", "Known wording is matched exactly, with a cited rule for each match.", () => {
    const n = body.filter((c) => matchRules(c.text).some(inScope)).length;
    return { value: n, result: `${s(n, "line")} matched a cited rule` };
  });

  const findings = run("Read for meaning", "Landlords can word the same risk in many ways, so a trained model reads every line as well.", () => {
    const out: Finding[] = [];
    for (const c of body) for (const r of labelClause(c.text)) if (inScope(r.ruleId)) out.push({ clauseId: c.id, ruleId: r.ruleId, flag: RULE[r.ruleId].flag, quote: c.text, by: r.by, confidence: r.confidence });
    const extra = out.filter((f) => f.by === "model").length;
    return { value: out, result: extra ? `The model found ${s(extra, "more line")} in unusual wording` : `The model agreed with the rules and added nothing${byRule ? "" : ". No risky wording found"}` };
  });

  if (findings.length) run("Check my own work", "A second method should agree before I show a flag. I compare each line with the clauses I was trained on.", () => {
    let weak = 0;
    for (const f of findings) {
      const same = nearest(f.quote, f.ruleId);
      f.near = same.text;
      if (f.by === "model") { const any = nearest(f.quote); if (any.label !== f.ruleId || any.sim < 0.3) { f.weak = true; weak++; } }
    }
    return { value: weak, result: weak ? `${s(weak, "flag")} had only a weak match. Marked “low confidence” for you to judge` : "Every flag has a close match", status: weak ? "warn" : "ok" };
  });
  else skip("Check my own work", "There are no flags to double-check.");

  const facts = readFacts(text);
  const sums = facts.annualRent ? run("Check the sums", "The contract states amounts, and people rarely add them up.", () => {
    const v = checkSums(clauses, facts);
    return { value: v, result: v.length ? `${s(v.length, "sum does", "sums do")} not add up` : `Rent ${facts.annualRent!.toLocaleString("en-US")}${facts.deposit ? `, deposit ${facts.deposit.toLocaleString("en-US")}` : ""}. The figures I could check agree`, status: v.length ? "warn" : "ok" };
  }) : (skip("Check the sums", "I found no rent figure to check."), []);

  const risky = findings.filter((f) => f.flag !== "normal");
  if (risky.length) run("Look up the law", "Each risky line should sit beside the rule and other passages on the same subject.", () => {
    let n = 0;
    for (const f of risky) { f.related = retrieve(`${RULE[f.ruleId].title} ${f.quote}`, { shared, k: 4, loose: true }).map((h) => h.passage.id).filter((id) => id !== f.ruleId).slice(0, 2); n += f.related.length; }
    return { value: n, result: `Found ${s(n, "related passage")} in the law library` };
  });
  else skip("Look up the law", "There are no risky lines to look up.");

  const missing = run("Look for what is missing", "A contract can also hurt you through what it leaves out.", () => {
    const m = findMissing(text, situation).filter((x) => x.id !== "M2" || !findings.some((f) => f.ruleId === "R14" || f.ruleId === "R16"));
    return { value: m, result: m.length ? `${s(m.length, "thing")} missing: ${m.map((x) => x.title.toLowerCase()).join("; ")}` : "The items I look for are all there" };
  });

  const unchecked = [
    "Whether the Arabic text says the same as the English. The Arabic version prevails.",
    "Whether the person signing really owns the home or may act for the owner.",
    ...(shared ? ["Renewal and eviction rules for shared housing. We could not read the official text of Law No. 4 of 2026."] : ["Whether the rent matches the official rental index for this building."]),
    "Dates, names and anything in a page, addendum or message you did not add here.",
  ];
  const analysis: Analysis = { clauses, findings, missing, unchecked, facts };

  run("Prepare your questions", "Reading a summary is not the same as understanding, so I build situations from your own figures.", () => {
    const q = buildQuiz(analysis, situation);
    return { value: q, result: `${s(q.length, "situation")} ready` };
  });

  const open = risky.length + missing.length + sums.length;
  steps.push({ tool: "Stop and hand over", why: "The decision is yours. I cannot tell you a contract is safe.", result: open ? `${s(open, "point")} for you to settle before signing` : "I found nothing to flag. That does not mean the contract is safe", ms: 0, status: "stop" });
  return { text, analysis, sums, steps, hidden: masked.hidden, numbered: numbered.added, looksShared: looksShared && !shared };
}
