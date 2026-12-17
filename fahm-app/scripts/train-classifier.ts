import { writeFileSync } from "node:fs";
import { TRAIN_ALL } from "../src/lib/examples.ts";
import { featurise, tokens, type Idf } from "../src/lib/classifier.ts";

const TRAIN = TRAIN_ALL;
const DIMS = 4096, EPOCHS = 120, LR = 1.6, L2 = 2e-5;
const labels = Object.keys(TRAIN);
type Row = { f: Map<number, number>; y: number };
const all = Object.values(TRAIN).flat();
const df: Record<string, number> = {};
all.forEach((t) => new Set(tokens(t)).forEach((w) => (df[w] = (df[w] ?? 0) + 1)));
const idf: Idf = { "*": +Math.log(1 + all.length).toFixed(3) };
for (const w in df) idf[w] = +Math.log(1 + all.length / df[w]).toFixed(3);
const rows: Row[] = labels.flatMap((l, y) => TRAIN[l].map((t) => ({ f: featurise(t, DIMS, idf), y })));

// deterministic shuffle so a retrain gives the same file
let seed = 42;
const rand = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);

export function train(data: Row[]) {
  const W = labels.map(() => new Float64Array(DIMS));
  const B = new Float64Array(labels.length);
  const order = data.map((_, i) => i);
  for (let e = 0; e < EPOCHS; e++) {
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const lr = LR / (1 + e * 0.02);
    for (const i of order) {
      const { f, y } = data[i];
      const z = W.map((w, l) => { let s = B[l]; f.forEach((x, k) => (s += x * w[k])); return s; });
      const m = Math.max(...z); const ex = z.map((v) => Math.exp(v - m)); const sum = ex.reduce((a, b) => a + b, 0);
      for (let l = 0; l < labels.length; l++) {
        const g = ex[l] / sum - (l === y ? 1 : 0);
        if (Math.abs(g) < 1e-4) continue;
        B[l] -= lr * 0.1 * g;
        f.forEach((x, k) => (W[l][k] -= lr * (g * x + L2 * W[l][k])));
      }
    }
  }
  return { W, B };
}
const score = (m: ReturnType<typeof train>, f: Map<number, number>) => {
  const z = m.W.map((w, l) => { let s = m.B[l]; f.forEach((x, k) => (s += x * w[k])); return s; });
  return z.indexOf(Math.max(...z));
};

// 5-fold cross-validation on training data only
const idx = rows.map((_, i) => i).sort(() => rand() - 0.5);
let ok = 0;
const oof: { p: number; pred: number; y: number }[] = [];
for (let k = 0; k < 5; k++) {
  const hold = new Set(idx.filter((_, i) => i % 5 === k));
  const m = train(rows.filter((_, i) => !hold.has(i)));
  hold.forEach((i) => {
    if (score(m, rows[i].f) === rows[i].y) ok++;
    const z = m.W.map((w, l) => { let s = m.B[l]; rows[i].f.forEach((x, k) => (s += x * w[k])); return s; });
    const mx = Math.max(...z), ex = z.map((v) => Math.exp(v - mx)), sum = ex.reduce((a, b) => a + b, 0), l = z.indexOf(mx);
    oof.push({ p: ex[l] / sum, pred: l, y: rows[i].y });
  });
}
const none = labels.indexOf("none");
for (const t of [0.2, 0.3, 0.35, 0.4, 0.45, 0.5, 0.6]) {
  const fl = oof.filter((o) => o.pred !== none && o.p >= t), tp = fl.filter((o) => o.pred === o.y).length, pos = oof.filter((o) => o.y !== none).length;
  const falseAlarm = oof.filter((o) => o.y === none && o.pred !== none && o.p >= t).length, neg = oof.filter((o) => o.y === none).length;
  console.log(`cut-off ${t}: precision ${(tp / fl.length).toFixed(2)} recall ${(tp / pos).toFixed(2)} ordinary clauses wrongly flagged ${falseAlarm}/${neg}`);
}
const cv = ok / rows.length;

const { W, B } = train(rows);
let mx = 0; W.forEach((w) => w.forEach((v) => (mx = Math.max(mx, Math.abs(v)))));
const scale = mx / 127;
const q = new Int8Array(labels.length * DIMS);
W.forEach((w, l) => w.forEach((v, i) => (q[l * DIMS + i] = Math.round(v / scale))));
writeFileSync(new URL("../src/lib/model.json", import.meta.url), JSON.stringify({ labels, dims: DIMS, scale, weights: Buffer.from(q.buffer).toString("base64"), bias: [...B].map((b) => +b.toFixed(5)), idf, trainedOn: rows.length }));
console.log({ clauses: rows.length, labels: labels.length, crossValidatedAccuracy: +cv.toFixed(3), kb: Math.round((q.length * 4) / 3 / 1024) });
