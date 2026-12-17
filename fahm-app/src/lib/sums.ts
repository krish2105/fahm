import type { Clause, Facts } from "./types.ts";

export interface SumIssue { clauseId: number; title: string; detail: string; quote: string }
const N: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, twelve: 12 };
const num = (s: string) => Number(s.replace(/[^\d.]/g, ""));
const aed = (n: number) => "AED " + Math.round(n).toLocaleString("en-US");

/** Arithmetic that a reader in a hurry rarely does. Plain code, so the answers are exact. */
export function checkSums(clauses: Clause[], facts: Facts): SumIssue[] {
  const out: SumIssue[] = [], rent = facts.annualRent;
  if (!rent) return out;
  for (const c of clauses) {
    const ch = c.text.match(/\b(one|two|three|four|five|six|twelve|\d{1,2})\s+(?:post[- ]?dated\s+)?(?:cheques?|checks|instal+ments?)\s+of\s+aed\s?([\d,]+)/i);
    if (ch) {
      const total = (N[ch[1].toLowerCase()] ?? Number(ch[1])) * num(ch[2]);
      if (Math.abs(total - rent) > 1) out.push({ clauseId: c.id, quote: c.text, title: "The cheques do not add up to the rent", detail: `${ch[1]} payments of ${aed(num(ch[2]))} come to ${aed(total)}, but the annual rent is ${aed(rent)}. Ask which figure is right.` });
    }
    const pc = c.text.match(/(\d+(?:\.\d+)?)\s?%\s+of\s+the\s+annual\s+rent[^.]*?aed\s?([\d,]+)/i);
    if (pc) {
      const should = (Number(pc[1]) / 100) * rent;
      if (Math.abs(should - num(pc[2])) > 1) out.push({ clauseId: c.id, quote: c.text, title: "The percentage and the amount disagree", detail: `${pc[1]}% of ${aed(rent)} is ${aed(should)}, but the contract says ${aed(num(pc[2]))}. Ask which figure is right.` });
    }
  }
  return out;
}
