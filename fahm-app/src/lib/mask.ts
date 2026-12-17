export interface MaskResult { text: string; hidden: { kind: string; count: number }[] }

const PATTERNS: [string, RegExp][] = [
  ["Emirates ID", /\b784[- ]?\d{4}[- ]?\d{7}[- ]?\d\b/g],
  ["Email", /\b[\w.+-]+@[\w-]+\.[\w.]+\b/g],
  ["IBAN", /\bAE\d{2}[ ]?(?:\d{4}[ ]?){4}\d{3}\b/gi],
  ["Phone", /(?:\+|00)971[\s-]?\d(?:[\s-]?\d){7,8}\b|\b05\d[\s-]?\d{3}[\s-]?\d{4}\b/g],
  ["Passport", /(?<=passport(?:\s+(?:no\.?|number))?\s*:?\s*)[A-Z]{1,2}\d{6,8}\b/gi],
  ["Name", /(?<=^(?:tenant|landlord|lessor|lessee|owner|occupant|main tenant|company representative):\s?)(?=\S)[^\n,]+/gim],
];

/** Hides personal details on the device, before any analysis or network call. Pattern-based, so people should still check. */
export function maskPersonal(input: string): MaskResult {
  let text = input;
  const hidden: MaskResult["hidden"] = [];
  for (const [kind, re] of PATTERNS) {
    let count = 0;
    text = text.replace(re, () => (count++, `[${kind} hidden]`));
    if (count) hidden.push({ kind, count });
  }
  return { text, hidden };
}
