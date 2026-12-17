import { writeFileSync } from "node:fs";
import { TEST } from "./test-data.ts";
import { TEST2 } from "./test-data-2.ts";
import { RAG, OFF_TOPIC, RAG_FINAL, OFF_TOPIC_FINAL } from "./rag-questions.ts";
import { retrieve } from "../src/lib/retrieve.ts";
import { CORPUS } from "../src/lib/corpus.ts";
import { labelClause, CUT_OFF, trainedOn } from "../src/lib/analyse.ts";

const modes = { "Rules only": { rules: true, model: false }, "Model only": { rules: false, model: true }, "Rules and model": { rules: true, model: true } };
function score(set: [string, string][], show: boolean) {
  const pos = set.filter(([l]) => l !== "none"), neg = set.filter(([l]) => l === "none");
  const out: Record<string, unknown>[] = [], misses: string[] = [];
  for (const [name, use] of Object.entries(modes)) {
    let hit = 0, wrong = 0, flagged = 0;
    for (const [l, t] of pos) {
      const got = labelClause(t, use).map((g) => g.ruleId);
      if (got.includes(l)) hit++; else if (name === "Rules and model") misses.push(`${l} -> ${got.join("+") || "missed"}: ${t}`);
      if (got.length) flagged++;
      wrong += got.filter((g) => g !== l).length;
    }
    const alarms = neg.filter(([, t]) => labelClause(t, use).length);
    if (name === "Rules and model") alarms.forEach(([, t]) => misses.push(`false alarm ${labelClause(t, use).map((g) => g.ruleId)}: ${t}`));
    wrong += alarms.length;
    out.push({ mode: name, recall: +(hit / pos.length).toFixed(3), precision: +(hit / (hit + wrong)).toFixed(3), noticed: +(flagged / pos.length).toFixed(3), falseAlarms: `${alarms.length}/${neg.length}`, hit, total: pos.length });
  }
  console.table(out); if (show) console.log(misses.join("\n"));
  return { heldOut: set.length, positives: pos.length, negatives: neg.length, results: out };
}
const one = score(TEST, false), two = score(TEST2, true);

// Retrieval: is a correct passage first, or in the top 3? Does it stay silent on questions outside the library?
function ragScore(qs: typeof RAG, off: string[]) {
  let at1 = 0, at3 = 0; const miss: string[] = [];
  for (const r of qs) { const h = retrieve(r.q, { shared: !!r.shared, k: 3 }).map((x) => x.passage.id); if (r.ok.includes(h[0])) at1++; if (h.some((x) => r.ok.includes(x))) at3++; else miss.push(`${r.q} -> ${h.join(", ") || "nothing"}`); }
  const loud = off.filter((q) => retrieve(q, { shared: false }).length);
  console.log(miss.join("\n"), loud.map((q) => "answered off-topic: " + q).join("\n"));
  return { questions: qs.length, top1: at1, top3: at3, offTopic: off.length, stayedSilent: off.length - loud.length };
}
const rag = { passages: CORPUS.length, ...ragScore(RAG_FINAL, OFF_TOPIC_FINAL), development: ragScore(RAG, OFF_TOPIC) };
console.log(rag);
writeFileSync(new URL("../data/eval.json", import.meta.url), JSON.stringify({ date: "2026-12-17", trainedOn, cutOff: CUT_OFF, ...one, second: two, rag }, null, 2));
