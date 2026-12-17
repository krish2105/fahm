import type { Analysis, Situation } from "./types.ts";

export interface Question { id: string; ruleId?: string; scene: string; options: string[]; answer: number; because: string }

const aed = (n: number) => "AED " + Math.round(n).toLocaleString("en-US");

/** Scenario questions. Answers come from the rule base and figures read from the contract, never from free AI text. */
export function buildQuiz(a: Analysis, s: Situation): Question[] {
  const has = (id: string) => a.findings.some((f) => f.ruleId === id);
  const q: Question[] = [];
  const add = (x: Question) => q.push(x);

  if (has("R30")) add({ id: "q30", ruleId: "R30", scene: "You paid three months up front for the room and need to leave after one. The contract says prepaid rent is non-refundable. What is your position?", options: ["The money is gone, because I signed it", "I can ask for it back: lawyers report the law allows a refund, less one month", "I get all three months back"], answer: 1, because: "Lawyers quoting Law No. 4 of 2026 say an occupant can leave on notice and recover prepaid rent, less one month. Confirm it with the Rental Disputes Centre." });
  if (has("R14") && a.facts.annualRent) {
    const pen = (a.facts.annualRent / 12) * (a.facts.exitMonths ?? 2);
    add({ id: "q14", ruleId: "R14", scene: `You lose your job and leave after seven months. The contract has a penalty of ${a.facts.exitMonths ?? 2} months' rent, and rent is ${aed(a.facts.annualRent)} a year. What does the contract say you owe?`, options: [aed(pen), "Nothing, because I lost my job", aed((a.facts.annualRent / 12) * 5)], answer: 0, because: `One month is ${aed(a.facts.annualRent / 12)}, so the penalty is ${aed(pen)}. Job loss does not cancel it automatically, so negotiate before you sign.` });
  }
  if (has("R5")) add({ id: "q5", ruleId: "R5", scene: `You move out and the home is in good condition. The contract says the deposit${a.facts.deposit ? ` of ${aed(a.facts.deposit)}` : ""} is not returned. What does the law say?`, options: ["The contract is final", "The deposit should be returned, less real repair costs", "I get back half"], answer: 1, because: "Article 20 of Law 26 of 2007 allows a deposit only if the landlord undertakes to refund it, or what remains, at expiry." });
  if (has("R1")) add({ id: "q1", ruleId: "R1", scene: "Your year ends next week. The landlord says you must leave because the contract says so. Is that enough?", options: ["Yes, the contract ended", "No, the law needs a listed reason and 12 months' formal notice", "Yes, if they give one month's notice"], answer: 1, because: "Article 25(2) of Law 33 of 2008 allows eviction at expiry only on four grounds, with 12 months' notice by notary or registered mail." });
  if (has("R11")) add({ id: "q11", ruleId: "R11", scene: "In month five the landlord asks for higher rent, pointing to the contract. What applies to a one-year lease?", options: ["I must pay from next month", "Changes belong at renewal, within the official cap", "I must leave if I refuse"], answer: 1, because: "Decree 43 of 2013 and Article 13 tie rent changes to renewal." });
  if (has("R17")) add({ id: "q17", ruleId: "R17", scene: "The AC compressor fails in August. The contract says all maintenance is yours. Who is likely to be asked to pay?", options: ["The landlord, always", "Me, because I agreed to this line", "The building"], answer: 1, because: "Article 16 puts repairs on the landlord unless you agree otherwise. This line is you agreeing otherwise. It is disputed, so fix it before signing." });
  if (has("R4")) add({ id: "q4", ruleId: "R4", scene: "You are five days late with rent and find your room locked. Is that allowed because the contract says so?", options: ["Yes, I agreed to it", "No, locking you out or cutting services is prohibited", "Yes, after a warning"], answer: 1, because: "Article 34 of Law 26 of 2007 prohibits cutting services or disturbing the tenant, whatever the contract says." });
  if (has("R8")) add({ id: "q8", ruleId: "R8", scene: "At renewal the agent asks for the fee written in the contract. Can you be evicted for not paying it?", options: ["Yes", "No, the Rental Disputes Centre says such fees are prohibited", "Only after 30 days"], answer: 1, because: "The Dubai Land Department published the RDC chairman's position that renewal fees cannot be claimed and are not a ground for eviction." });
  if (has("R2")) add({ id: "q2", ruleId: "R2", scene: "The landlord sells the flat in month four. What happens to your lease?", options: ["It ends on the sale", "It continues to the end of the term", "The buyer decides"], answer: 1, because: "Article 28 of Law 26 of 2007 says a sale does not affect a fixed-term tenant's right to stay." });
  if (s.space !== "flat" && s.lessor === "tenant") add({ id: "q29", scene: "The person renting you this room is a tenant of the flat, not the owner. What is the main risk?", options: ["None, if we both sign", "They may not be allowed to rent it, so my contract may not protect me", "I must pay more deposit"], answer: 1, because: "Law No. 4 of 2026 lets only the owner or an authorised company lease shared housing. Tenants may not sublet any part." });

  const key = q.slice(0, 4);
  // One calm question: is this alarming line normal? It catches people who start to distrust everything.
  if (a.findings.some((f) => f.ruleId === "R20" && /cheque/i.test(f.quote))) key.push({ id: "n20", ruleId: "R20", scene: "The contract asks for post-dated cheques. Should this stop you signing?", options: ["Yes, it is a warning sign", "No, it is normal in Dubai. Check the dates and amounts"], answer: 1, because: "Payment dates are for both sides to agree. Four equal instalments is the legal default if nothing is agreed." });
  else if (has("R28")) key.push({ id: "n28", ruleId: "R28", scene: "The contract says you cannot sublet. Is this unusual?", options: ["Yes, I should refuse it", "No, it is normal, and breaking it can lead to eviction"], answer: 1, because: "Subletting needs the landlord's written consent under Article 24." });
  if (key.length < 3) key.push({ id: "lang", scene: "The Arabic and English versions of your contract say different things. Which one counts in Dubai?", options: ["The one I read", "The Arabic one", "The English one"], answer: 1, because: "Clause 13 of the official contract says the Arabic text prevails." });
  return key;
}
