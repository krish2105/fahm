import { describe, expect, it } from "vitest";
import { analyse, labelClause } from "../src/lib/analyse.ts";
import { SAMPLES } from "../src/lib/samples.ts";
import { RULES } from "../src/lib/rules.ts";
import { rentCap } from "../src/lib/rent.ts";
import { maskPersonal } from "../src/lib/mask.ts";
import { buildQuiz } from "../src/lib/quiz.ts";
import { checkLetting } from "../src/lib/letting.ts";
import { answer } from "../src/lib/chat.ts";
import { buildMessage } from "../src/lib/promises.ts";
import { runAgent } from "../src/lib/agent.ts";
import { retrieve } from "../src/lib/retrieve.ts";
import { CORPUS } from "../src/lib/corpus.ts";
import { ensureNumbered } from "../src/lib/analyse.ts";

const sample = (id: string) => SAMPLES.find((s) => s.id === id)!;

describe("sample contracts", () => {
  for (const s of SAMPLES) {
    const a = analyse(s.text, s.situation);
    const ids = a.findings.map((f) => f.ruleId);
    it(`${s.id}: finds planted problems, apart from disclosed misses`, () => expect(s.planted.filter((p) => !ids.includes(p))).toEqual(s.knownMiss ?? []));
    it(`${s.id}: quotes are exact contract text`, () => a.findings.forEach((f) => { const c = a.clauses[f.clauseId]; expect(s.text.slice(c.start, c.end)).toBe(f.quote); }));
    it(`${s.id}: builds at least two questions with valid answers`, () => { const q = buildQuiz(a, s.situation); expect(q.length).toBeGreaterThanOrEqual(2); q.forEach((x) => expect(x.options[x.answer]).toBeTruthy()); });
  }
  it("fair contract raises no red or amber flag", () => {
    const s = sample("fair");
    expect(analyse(s.text, s.situation).findings.filter((f) => f.flag !== "normal").map((f) => `${f.ruleId}: ${f.quote}`)).toEqual([]);
  });
});

describe("rules", () => {
  it("every rule has a source, three languages and a question", () => RULES.forEach((r) => { expect(r.source.url).toMatch(/^https:/); expect(r.plain.en && r.plain.hi && r.plain.ar && r.ask).toBeTruthy(); }));
  it("does not flag protective wording", () => {
    for (const t of ["The landlord shall not disconnect electricity or water.", "If Arabic and English differ, the Arabic text prevails.", "The rent shall not increase during the term."]) expect(labelClause(t, { rules: true, model: false })).toEqual([]);
  });
});

describe("rent cap, Decree 43 of 2013", () => {
  it.each([[60000, 60000, 0], [90000, 100000, 0], [85000, 100000, 5], [75000, 100000, 10], [65000, 100000, 15], [50000, 100000, 20], [110000, 100000, 0]])("%i against %i gives %i%%", (c, a, cap) => expect(rentCap(c, a)!.cap).toBe(cap));
  it("sends gaps between bands to the official calculator", () => expect(rentCap(89500, 100000)!.cap).toBeNull());
  it("rejects empty input", () => expect(rentCap(0, 100)).toBeNull());
});

describe("privacy", () => {
  it("hides ID, phone, email and names", () => {
    const m = maskPersonal("Tenant: A Person\nEmirates ID: 784-0000-0000000-0\nPhone: +971 50 000 0000\nmail a@b.com");
    expect(m.text).not.toMatch(/A Person|784-|\+971|a@b/);
    expect(m.hidden.length).toBe(4);
  });
});

describe("letting check", () => {
  it("stops a room let by another tenant", () => expect(checkLetting({ space: "room", lessor: "tenant", permit: "yes" }).tone).toBe("stop"));
  it("asks for a permit", () => expect(checkLetting({ space: "bed", lessor: "company", permit: "unsure" }).tone).toBe("ask"));
});

describe("chat", () => {
  const s = sample("studio"), a = analyse(s.text, s.situation);
  it("quotes the contract", () => expect(answer("Will I get my deposit back?", a, s.situation).quote).toContain("non-refundable"));
  it("never says safe to sign", () => expect(answer("Is this safe to sign?", a, s.situation).text).toMatch(/can't tell you/));
  it("admits when it does not know", () => expect(answer("What is the weather?", a, s.situation).text).toMatch(/can't answer/));
});

it("message lists promises and questions", () => expect(buildMessage(["Internet is included"], ["Who pays?"])).toMatch(/Internet is included[\s\S]*1\. Who pays\?/));

describe("agent", () => {
  const s = sample("studio"), r = runAgent(s.text, s.situation);
  it("ends by handing over and never claims safety", () => { expect(r.steps.at(-1)!.status).toBe("stop"); expect(r.steps.map((x) => x.result).join(" ")).not.toMatch(/safe/i); });
  it("finds the same planted problems as before", () => expect(s.planted.filter((p) => !r.analysis.findings.some((f) => f.ruleId === p))).toEqual([]));
  it("explains each flag with a known example and related law", () => { const f = r.analysis.findings.find((x) => x.ruleId === "R5")!; expect(f.near).toBeTruthy(); expect(f.related!.length).toBeGreaterThan(0); });
  it("catches cheques that do not add up", () => expect(r.sums[0].detail).toMatch(/66,000[\s\S]*60,000/));
  it("notices a room agreement entered as a whole home", () => expect(runAgent(sample("room").text, { space: "flat", lessor: "owner", permit: "unsure" }).looksShared).toBe(true));
  it("stays calm on the fair contract", () => { const f = sample("fair"), x = runAgent(f.text, f.situation); expect(x.analysis.findings.filter((y) => y.flag !== "normal")).toEqual([]); expect(x.sums).toEqual([]); });
  it("numbers an unnumbered contract", () => { const t = "The deposit is non-refundable and stays with the owner.\nThe tenant pays for all repairs including the AC unit.\nRent is paid monthly in advance by bank transfer."; expect(ensureNumbered(t).added).toBe(true); expect(runAgent(t, s.situation).analysis.findings.some((f) => f.ruleId === "R5")).toBe(true); });
});

describe("retrieval", () => {
  it("every passage has an https source", () => CORPUS.forEach((p) => expect(p.source.url).toMatch(/^https:/)));
  it("finds the deposit article", () => expect(retrieve("Will I get my deposit back?", { shared: false }).map((h) => h.passage.id)).toContain("L26-20"));
  it("keeps shared housing passages out of whole-home answers", () => expect(retrieve("Can another tenant rent me a bed space?", { shared: false }).some((h) => h.passage.scope === "shared")).toBe(false));
  it("returns nothing for an unrelated question", () => expect(retrieve("What is the weather tomorrow?", { shared: false })).toEqual([]));
  it("gives sources with a chat answer", () => { const s = sample("studio"); expect(answer("Who pays if the AC breaks?", analyse(s.text, s.situation), s.situation).sources!.length).toBeGreaterThan(0); });
});
