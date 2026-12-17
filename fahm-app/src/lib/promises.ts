export const PROMISE_IDEAS = ["The deposit comes back within 14 days", "The landlord fixes the AC", "The internet is included", "I can leave early if I lose my job", "Parking is included", "Only one other person shares the room"];

const KEY: Record<string, RegExp> = {
  deposit: /deposit|guarantee/i, ac: /\bac\b|air condition/i, internet: /internet|wifi/i, parking: /parking/i,
  early: /leave early|early/i, rent: /rent/i, paint: /paint/i, share: /share|people|persons|residents/i, furniture: /furnish|furniture|bed|wardrobe/i, ejari: /ejari|register/i,
};

/** Finds contract lines on the same subject. It points to the line; it does not decide whether the promise is kept. */
export function relatedClauses(promise: string, clauses: { id: number; ref: string; text: string }[]) {
  const keys = Object.values(KEY).filter((re) => re.test(promise));
  if (!keys.length) return [];
  return clauses.filter((c) => c.ref && keys.some((re) => re.test(c.text))).slice(0, 3);
}

export function buildMessage(promises: string[], asks: string[]): string {
  const p = promises.filter(Boolean), a = asks.filter(Boolean);
  if (!p.length && !a.length) return "";
  const lines = ["Hello, thank you for sending the contract. Before I sign, I'd like to confirm a few points in writing."];
  if (p.length) lines.push("", "When we spoke, I understood that:", ...p.map((x) => `- ${x.replace(/\.$/, "")}`), "Could you add these to the Additional Terms?");
  if (a.length) lines.push("", "I also have these questions about the contract:", ...a.map((x, i) => `${i + 1}. ${x}`));
  lines.push("", "Thank you. I'm happy to sign once these are settled.");
  return lines.join("\n");
}
