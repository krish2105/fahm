import type { Analysis, Situation } from "./types.ts";
import { RULE, FLAG_LABEL } from "./rules.ts";
import { isShared } from "./analyse.ts";
import { closestClause, retrieve } from "./retrieve.ts";

export interface Answer { text: string; quote?: string; ruleId?: string; steps?: string[]; unsupported?: boolean; sources?: { label: string; url: string; title: string; official: boolean }[] }

export const SUGGESTED = ["What if I lose my job?", "Will I get my deposit back?", "Who pays if the AC breaks?", "Can they raise my rent?", "Can I be told to leave when the year ends?", "Who registers Ejari?"];

/**
 * Retrieval with citation. Fahm searches its law library and this contract, then assembles the answer only from
 * what it found. No text is generated freely here, so this is not full RAG. Live mode (api/chat) adds the generator.
 */
export function answer(question: string, a: Analysis, s: Situation): Answer {
  if (/safe to sign|should i sign|is (it|this) (ok|okay|safe|good)/i.test(question)) {
    const bad = a.findings.filter((f) => f.flag !== "normal").length;
    return { text: `I can't tell you a contract is safe. I found ${bad} ${bad === 1 ? "line" : "lines"} to ask about and ${a.missing.length} ${a.missing.length === 1 ? "thing" : "things"} missing, and there are points I could not check. For advice on your own case, speak to a licensed lawyer or the Rental Disputes Centre.` };
  }
  const hits = retrieve(question, { shared: isShared(s), k: 4 });
  if (!hits.length) return { text: "I can't answer that from your contract or my law library. Try the Rental Disputes Centre or the Dubai Land Department." };
  const sources = hits.slice(0, 3).map((h) => ({ label: h.passage.source.label, url: h.passage.source.url, title: h.passage.title, official: h.passage.source.kind !== "secondary" }));
  const hit = hits.map((h) => h.passage.ruleId && a.findings.find((f) => f.ruleId === h.passage.ruleId)).find(Boolean);
  if (hit) {
    const r = RULE[hit.ruleId];
    return { text: `${r.plain.en} ${FLAG_LABEL[r.flag]}. You could ask: “${r.ask}”`, quote: hit.quote, ruleId: r.id, sources };
  }
  const top = hits.find((h) => !h.passage.ruleId) ?? hits[0], line = closestClause(question, a.clauses);
  return { text: `${line ? "This line of your contract is the closest I found." : "I found no line about this in your contract."} The general rule: ${top.passage.text}${line ? "" : " If it matters to you, ask for it in writing."}`, quote: line ? `${line.ref}. ${line.text}` : undefined, sources };
}
