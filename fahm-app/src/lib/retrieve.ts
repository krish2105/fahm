import { tokens } from "./classifier.ts";
import { CORPUS, type Passage } from "./corpus.ts";

/** Words that carry no topic in a question */
const QSTOP = new Set("what when who how can could will would should do does did my me we you your if they them get have there about much many long am i tell want need know please happen happens thing which good best give ask take make right okay ok way use really just also than then was were may might must new old am".split(" "));
const K1 = 1.4, B = 0.6;
/** Below this score Fahm says it cannot answer. Set on a few trial questions, then checked on the held-out question set. */
export const MIN_SCORE = 3.2;

const qTokens = (q: string) => [...new Set(tokens(q.replace(/[’']s\b/g, "")))].filter((t) => !QSTOP.has(t));

interface Doc { p: Passage; tf: Map<string, number>; len: number }
let index: { docs: Doc[]; idf: Map<string, number>; avg: number } | null = null;
function build() {
  const docs: Doc[] = CORPUS.map((p) => {
    const tf = new Map<string, number>();
    // The title counts three times, the search hints twice
    for (const t of tokens(`${p.title} ${p.title} ${p.title} ${p.text} ${p.keys ?? ""} ${p.keys ?? ""}`)) tf.set(t, (tf.get(t) ?? 0) + 1);
    return { p, tf, len: [...tf.values()].reduce((a, b) => a + b, 0) };
  });
  const df = new Map<string, number>();
  docs.forEach((d) => d.tf.forEach((_, t) => df.set(t, (df.get(t) ?? 0) + 1)));
  const idf = new Map([...df].map(([t, n]) => [t, Math.log(1 + (docs.length - n + 0.5) / (n + 0.5))]));
  return { docs, idf, avg: docs.reduce((a, d) => a + d.len, 0) / docs.length };
}

export interface Hit { passage: Passage; score: number }

/** BM25 keyword search over the law library. Returns nothing when no passage is close enough. */
export function retrieve(query: string, o: { shared: boolean; k?: number; min?: number; loose?: boolean }): Hit[] {
  index ??= build();
  const { docs, idf, avg } = index, q = qTokens(query);
  if (!q.length) return [];
  return docs
    .filter((d) => d.p.scope === "any" || d.p.scope === (o.shared ? "shared" : "flat"))
    .map((d) => {
      const got = q.filter((t) => d.tf.has(t));
      const score = got.reduce((s, t) => { const f = d.tf.get(t)!; return s + (idf.get(t) ?? 0) * ((f * (K1 + 1)) / (f + K1 * (1 - B + (B * d.len) / avg))); }, 0);
      // A passage must share at least two topic words with a longer question, and at least half of its topic words
      return { passage: d.p, score, enough: got.length >= Math.min(2, q.length) && got.length / q.length >= 0.5 };
    })
    .filter((h) => (o.loose || h.enough) && h.score >= (o.min ?? MIN_SCORE))
    .sort((a, b) => b.score - a.score)
    .slice(0, o.k ?? 3)
    .map(({ passage, score }) => ({ passage, score }));
}

/** The contract line that shares the most topic words with a question */
export function closestClause(query: string, clauses: { id: number; ref: string; text: string }[]) {
  index ??= build();
  const q = qTokens(query), idf = index.idf;
  let best: { id: number; ref: string; text: string } | null = null, top = 0;
  for (const c of clauses) {
    if (!c.ref) continue;
    const t = new Set(tokens(c.text));
    const s = q.reduce((a, w) => a + (t.has(w) ? (idf.get(w) ?? 2.5) : 0), 0);
    if (s > top) { top = s; best = c; }
  }
  return top >= 3 ? best : null;
}
