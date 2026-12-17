/**
 * A small multinomial logistic-regression text classifier over hashed word and character n-grams.
 * Trained by scripts/train-classifier.ts. Runs in the browser, offline, with no API key.
 */
export interface ModelFile {
  labels: string[];
  dims: number;
  scale: number;
  /** base64 of an Int8Array, labels x dims */
  weights: string;
  bias: number[];
  idf: Idf;
  trainedOn: number;
}

const STOP = new Set("the a an of to in on for and or be is are this that by with as at it its from will shall has have been any their his her he they per each".split(" "));

/** Words that mean the same thing in a lease. Folding them together lets a small training set go further. */
const CONCEPTS: Record<string, string> = Object.fromEntries(
  Object.entries({
    tenant: "lessee renter occupant resident tenants residents lessees",
    landlord: "owner lessor proprietor landlords",
    deposit: "security guarantee",
    sum: "amount money sum payment cash",
    leave: "vacate vacates vacated leaves leaving left depart departure move moves moving moved exit quit quitting gone surrender evacuate go goes empty",
    end: "expiry expiration expire expires ends ending finish finishes finished over completion close final last",
    early: "premature prematurely before ahead midterm halfway mid sooner",
    repair: "repairs maintenance upkeep fix fixes fixed servicing fault faults breakdown breakdowns breaks leaks",
    rent: "rental rents",
    raise: "increase increases increased rise rises upward uplift higher climb climbs up goes revised review adjusted",
    fee: "charge charges fees cost costs fine penalty bill bills billed charged compensation expense",
    renew: "renewal renewing renews renewed extend extended extending extension",
    sublet: "subletting sublease subleased assign letting let outsiders",
    cheque: "cheques check checks",
    bounce: "bounced returned dishonoured insufficient refuses failed",
    court: "tribunal courts rdc centre complaint complain case claim grievance grievances authorities",
    lease: "contract agreement tenancy",
    home: "property flat apartment unit premises studio",
    room: "bed bedspace",
    utility: "electricity water dewa cooling chiller power utilities gas internet wifi lights",
    refund: "returned repaid back return",
    notice: "notify notified inform informs informed announce announced warning told word notification",
    write: "written writing",
    paint: "painting repainting repaint walls",
    register: "registered registration ejari unregistered register",
    message: "whatsapp sms email text chat phone",
    say: "verbal oral said statements discussions promises broker agent",
    prevail: "governs precedence controlling followed prevails takes",
    cut: "disconnect suspended stopped switched blocked bar turn",
    market: "similar prevailing area",
    month: "months weeks days",
    advance: "prepaid upfront",
    not: "no never none cannot without nothing",
    small: "minor trivial little",
    sale: "sold buyer sell title transfer ownership",
    state: "condition",
  }).flatMap(([k, v]) => v.split(" ").map((w) => [w, k])),
);

const NUM: Record<string, true> = Object.fromEntries("one two three four five six seven eight nine ten eleven twelve fifteen twenty thirty sixty ninety".split(" ").map((w) => [w, true]));

function stem(w: string): string {
  return w.replace(/(ations?|ments?|ingly|ings?|edly|ed|ies|es|s|ly)$/, (m) => (w.length - m.length >= 4 ? "" : m));
}

export function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/aed\s?[\d,.]+|dhs?\s?[\d,.]+/g, " aedsum ")
    .replace(/\d+\s?%|per ?cent/g, " percent ")
    .replace(/\d[\d,.]*/g, " num ")
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map((w) => (NUM[w] ? "num" : (CONCEPTS[w] ?? stem(w))));
}

function hash(str: string, dims: number): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % dims;
}

/** Word rarity, learned from the training clauses and saved with the model */
export type Idf = Record<string, number>;

/** L2-normalised sparse feature vector: words, and pairs of words that appear together */
export function featurise(text: string, dims: number, idf: Idf = {}): Map<number, number> {
  const t = [...new Set(tokens(text))];
  const v = new Map<number, number>();
  const w8 = (w: string) => idf[w] ?? idf["*"] ?? 1;
  const add = (k: string, w: number) => {
    const i = hash(k, dims);
    v.set(i, (v.get(i) ?? 0) + w);
  };
  t.forEach((w, i) => {
    add("w:" + w, w8(w));
    for (let j = i + 1; j < t.length; j++) {
      const [a, b] = w < t[j] ? [w, t[j]] : [t[j], w];
      add("p:" + a + "_" + b, 0.22 * Math.sqrt(w8(a) * w8(b)));
    }
  });
  let n = 0;
  v.forEach((x) => (n += x * x));
  n = Math.sqrt(n) || 1;
  v.forEach((x, k) => v.set(k, x / n));
  return v;
}

export interface Prediction {
  label: string;
  p: number;
}

export class ClauseClassifier {
  private w: Int8Array;
  private m: ModelFile;
  constructor(m: ModelFile) {
    this.m = m;
    const bin = atob(m.weights);
    this.w = new Int8Array(bin.length);
    for (let i = 0; i < bin.length; i++) this.w[i] = (bin.charCodeAt(i) << 24) >> 24;
  }
  predict(text: string): Prediction[] {
    const { labels, dims, scale, bias, idf } = this.m;
    const f = featurise(text, dims, idf);
    const z = labels.map((_, l) => {
      let s = bias[l];
      f.forEach((x, i) => (s += x * this.w[l * dims + i] * scale));
      return s;
    });
    const max = Math.max(...z);
    const e = z.map((x) => Math.exp(x - max));
    const sum = e.reduce((a, b) => a + b, 0);
    return labels.map((label, i) => ({ label, p: e[i] / sum })).sort((a, b) => b.p - a.p);
  }
}
