import { featurise } from "./classifier.ts";
import { EXAMPLES } from "./examples.ts";
import { modelFile } from "./analyse.ts";

let cache: { label: string; text: string; f: Map<number, number> }[] | null = null;
const feats = () => (cache ??= EXAMPLES.map((e) => ({ ...e, f: featurise(e.text, modelFile.dims, modelFile.idf) })));
const dot = (a: Map<number, number>, b: Map<number, number>) => { let s = 0; const [x, y] = a.size < b.size ? [a, b] : [b, a]; x.forEach((v, k) => { const w = y.get(k); if (w) s += v * w; }); return s; };

/** The most similar training clause. Used to explain a flag and to double-check the model. */
export function nearest(text: string, label?: string) {
  const f = featurise(text, modelFile.dims, modelFile.idf);
  let best = { label: "none", text: "", sim: 0 };
  for (const e of feats()) { if (label && e.label !== label) continue; const s = dot(f, e.f); if (s > best.sim) best = { label: e.label, text: e.text, sim: s }; }
  return best;
}
