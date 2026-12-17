"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Idea3D } from "../three.tsx";
import { ANALOGIES, HILLS, JOURNEY, LADDER, RISKS, SCAMPER, SCENARIOS, STEEP, TALENT, WHEEL } from "../../lib/process-data.ts";
import { LIMITS } from "../../lib/agent.ts";
import evalData from "../../../data/eval.json" with { type: "json" };

const gap = (g: string) => ({ "--gap": g }) as React.CSSProperties;
export const Assume = ({ t = "Assumption to test in interviews" }: { t?: string }) => <span className="flag assume">{t}</span>;

export function JourneyMap() {
  const [i, setI] = useState(3), [both, setBoth] = useState(true);
  const X = (n: number) => 70 + n * 110, Y = (v: number) => 110 - v * 38, s = JOURNEY[i];
  const line = (k: "today" | "fahm") => JOURNEY.map((j, n) => `${X(n)},${Y(j[k])}`).join(" ");
  return (
    <section className="stack" style={gap("1.2rem")}>
      <div className="row between"><h2>Journey map: today and with Fahm</h2><Assume /></div>
      <div className="row between"><div className="legend"><span><i style={{ background: "var(--series-b)" }} />Today</span>{both && <span><i style={{ background: "var(--series-a)" }} />With Fahm (our aim)</span>}</div><button className="btn ghost sm" aria-pressed={both} onClick={() => setBoth(!both)}>{both ? "Hide future state" : "Show future state"}</button></div>
      <div className="card scroll"><svg viewBox="0 0 800 240" style={{ minWidth: 640, width: "100%" }} role="img" aria-label="How the renter feels at each of seven stages, today and with Fahm">
        <line x1="40" x2="770" y1={Y(0)} y2={Y(0)} stroke="var(--line)" /><text x="40" y={Y(2) + 4} fontSize="12" fill="var(--ink-2)">Good</text><text x="40" y={Y(-2) + 4} fontSize="12" fill="var(--ink-2)">Bad</text>
        {both && <polyline points={line("fahm")} fill="none" stroke="var(--series-a)" strokeWidth="3" strokeDasharray="7 5" />}
        <polyline points={line("today")} fill="none" stroke="var(--series-b)" strokeWidth="3" />
        {JOURNEY.map((j, n) => <g key={j.stage} onClick={() => setI(n)} style={{ cursor: "pointer" }}>
          {n === i && <rect x={X(n) - 52} y="14" width="104" height="212" rx="10" fill="var(--mark-soft)" />}
          {both && <circle cx={X(n)} cy={Y(j.fahm)} r="6" fill="var(--series-a)" stroke="#fff" strokeWidth="2" />}
          <circle cx={X(n)} cy={Y(j.today)} r="6" fill="var(--series-b)" stroke="#fff" strokeWidth="2" />
          <text x={X(n)} y="216" textAnchor="middle" fontSize="13" fontWeight={n === i ? 700 : 500} fill="var(--ink)">{j.stage}</text></g>)}
      </svg></div>
      <div className="seg" role="group" aria-label="Stage" style={{ justifySelf: "start" }}>{JOURNEY.map((j, n) => <button key={j.stage} aria-pressed={n === i} onClick={() => setI(n)}>{j.stage}</button>)}</div>
      <div className="grid3 three" aria-live="polite">{[["Doing", s.doing], ["Pain", s.pain], ["Opportunity", s.chance]].map(([k, v]) => <div key={k} className="card stack" style={gap("0.4rem")}><h4>{k}</h4><p>{v}</p></div>)}</div>
    </section>);
}

export function Analogies() {
  return (<section className="stack" style={gap("1.2rem")}><h2>Borrowed from other fields</h2><p className="lede">IDEO calls this analogous inspiration: look at how other fields solve the same human problem.</p>
    <div className="grid2 two">{ANALOGIES.map((a) => <div key={a.from} className="card stack" style={gap("0.5rem")}><h3>{a.from}</h3><p className="muted">{a.idea}</p><p><b>What Fahm took:</b> {a.took}</p></div>)}</div></section>);
}

export function Hills() {
  return (<section className="stack" style={gap("1.2rem")}><div className="row between"><h2>Hill statements</h2><Assume t="Targets to test, not results" /></div><p className="lede">Each one names who, what they can do, and the “wow” that makes it worth building.</p>
    <div className="grid3 three">{HILLS.map((h) => <div key={h.who} className="card lift stack" style={gap("0.7rem")}>{[["Who", h.who], ["What", h.what], ["Wow", h.wow]].map(([k, v]) => <p key={k}><span className={"flag " + (k === "Wow" ? "assume" : "plain")} style={{ marginInlineEnd: 8 }}>{k}</span>{v}</p>)}</div>)}</div></section>);
}

const LETTERS = ["S", "C", "A", "M", "P", "E", "R"];
export function Scamper() {
  const [lane, setLane] = useState<number | null>(null), [pick, setPick] = useState("0"), [view, setView] = useState<"3D" | "Table">("3D");
  const ideas = SCAMPER.map((s, i) => ({ id: String(i), label: `${s.letter} ${i + 1}`, evidence: s.evidence, original: s.original, lane: LETTERS.indexOf(s.letter), keep: s.keep }));
  const cur = SCAMPER[+pick], tone = { Kept: "normal", Later: "costly", Dropped: "plain" } as const;
  return (<section className="stack" style={gap("1.2rem")}>
    <h2>SCAMPER: seven ways to change the idea</h2><p className="lede">We started from the obvious product, a clause scanner, and pushed it with seven questions. Choose a letter.</p>
    <div className="row between"><div className="seg" role="group" aria-label="SCAMPER letter"><button aria-pressed={lane === null} onClick={() => setLane(null)}>All</button>{LETTERS.map((l, i) => <button key={l} aria-pressed={lane === i} onClick={() => { setLane(i); setPick(String(SCAMPER.findIndex((s) => s.letter === l))); }}>{l}</button>)}</div><div className="seg" role="group" aria-label="View">{(["3D", "Table"] as const).map((v) => <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>)}</div></div>
    <div className="split top">
      {view === "3D" ? <div className="canvas3d" style={{ height: 500 }}><Idea3D ideas={ideas} lanes={LETTERS} lane={lane} picked={pick} onPick={setPick} /></div>
        : <div className="card scroll"><table className="data"><thead><tr><th>Letter</th><th>Idea</th><th>Decision</th></tr></thead><tbody>{SCAMPER.map((s, i) => <tr key={i} onClick={() => setPick(String(i))} style={{ cursor: "pointer", background: pick === String(i) ? "var(--mark-soft)" : undefined }}><td>{s.name}</td><td>{s.idea}</td><td>{s.keep}</td></tr>)}</tbody></table></div>}
      <motion.div key={pick} className="card lift stack" aria-live="polite" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="row"><span style={{ font: "700 2.6rem/1 var(--display)", color: "var(--accent)" }}>{cur.letter}</span><div><h3>{cur.name}</h3><span className="small muted">{cur.prompt}</span></div></div>
        <p className="lede">{cur.idea}</p><p><span className={"flag " + tone[cur.keep]} style={{ marginInlineEnd: 8 }}>{cur.keep}</span>{cur.why}</p>
        <p className="small muted">Each pin is one idea, labelled with its letter. Height shows how original the idea is in the UAE, and distance to the right shows the evidence behind it. Both are our own scores from 0 to 3.</p>
      </motion.div>
    </div></section>);
}

export function Envision() {
  const [sc, setSc] = useState(1), [ring, setRing] = useState(2);
  return (<>
    <section className="stack" style={gap("1.2rem")}><h2>What if? Four futures for 2035</h2><p className="lede">Two things we cannot control: how fast AI spreads, and how much people trust it. Fahm has to make sense in all four corners.</p>
      <div className="split top">
        <div className="grid2" style={{ gridTemplateColumns: "1fr 1fr", gap: "0.7rem" }}>{[0, 1, 2, 3].map((i) => <button key={i} className="opt" aria-pressed={sc === i} onClick={() => setSc(i)} style={{ minHeight: 120 }}><b>{SCENARIOS[i].name}</b><span>{SCENARIOS[i].axis}</span></button>)}</div>
        <motion.div key={sc} className="card lift stack" aria-live="polite" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><h3>{SCENARIOS[sc].name}</h3><p><b>The world.</b> {SCENARIOS[sc].world}</p><p><b>Fahm in it.</b> {SCENARIOS[sc].fahm}</p></motion.div>
      </div>
      <div className="result ask" style={{ background: "var(--mark-soft)", borderColor: "#e6d27a" }}><h3 style={{ color: "var(--ink)" }}>Wild card: a plain-language summary becomes compulsory for every contract</h3><p>The clause explanations would no longer be special. The letting check, the understanding check and written promises would still be needed, so those are the parts we protect.</p></div></section>
    <section className="stack" style={gap("1.2rem")}><h2>Futures wheel</h2><p className="lede">What follows if {WHEEL.centre.toLowerCase()}? Opportunities and threats appear in the outer rings.</p>
      <div className="seg" role="group" aria-label="Ring" style={{ justifySelf: "start" }}>{["First effects", "Second effects", "Third effects"].map((t, i) => <button key={t} aria-pressed={ring === i} onClick={() => setRing(i)}>{t}</button>)}</div>
      <div className="split top">
        <svg viewBox="0 0 400 400" role="img" aria-label="Three rings around a central change" style={{ maxWidth: 420, width: "100%", justifySelf: "center" }}>{[190, 135, 80].map((r, i) => <circle key={r} cx="200" cy="200" r={r} fill={2 - i === ring ? "var(--mark-soft)" : i % 2 ? "#fff" : "var(--sunk)"} stroke={2 - i === ring ? "#d9b800" : "var(--line)"} strokeWidth={2 - i === ring ? 3 : 1} onClick={() => setRing(2 - i)} style={{ cursor: "pointer" }} />)}<circle cx="200" cy="200" r="46" fill="var(--ink)" /><text x="200" y="196" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">AI reads</text><text x="200" y="212" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">every contract</text>{[["1st", 80], ["2nd", 135], ["3rd", 190]].map(([t, r]) => <text key={t} x="200" y={200 - (r as number) + 20} textAnchor="middle" fontSize="12" fill="var(--ink-2)">{t}</text>)}</svg>
        <ul className="stack" aria-live="polite">{WHEEL.rings[ring].map((t) => <motion.li key={t} className="card" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>{t}</motion.li>)}</ul>
      </div></section>
    <section className="stack" style={gap("1.2rem")}><h2>Trends behind “why now” (STEEP)</h2><div className="grid3 three">{STEEP.map((x) => <div key={x.k} className="card stack" style={gap("0.4rem")}><h4>{x.k}</h4><p className="muted">{x.t}</p></div>)}</div></section>
  </>);
}

const need = (p1: number, lift: number) => { const p2 = p1 + lift; return Math.ceil(((1.96 + 0.84) ** 2 * (p1 * (1 - p1) + p2 * (1 - p2))) / lift ** 2); };
export function AbTest() {
  const [base, setBase] = useState(50), [lift, setLift] = useState(15);
  const n = need(base / 100, lift / 100), pts = [5, 10, 15, 20, 25, 30].map((l) => ({ l, n: need(base / 100, l / 100) })), max = pts[0].n;
  return (<section className="stack" style={gap("1.2rem")}><h2>A/B test plan</h2><p className="lede">One question decides Fahm's main screen: should people answer first, or read the explanation first?</p>
    <div className="grid2 two">
      <div className="card stack"><h3>The experiment</h3><table className="data"><tbody>
        <tr><th>Version A</th><td>Explanation first, then the situations</td></tr><tr><th>Version B</th><td>Situations first, then the explanation (today's design)</td></tr>
        <tr><th>Main measure</th><td>Right answers on a new set of situations, one day later</td></tr><tr><th>Also watch</th><td>Confidence minus accuracy, time taken, people who quit</td></tr>
        <tr><th>We expect</th><td>B scores higher, because answering first makes people think</td></tr><tr><th>Stop if</th><td>More people quit in B, or confidence rises while accuracy does not</td></tr></tbody></table></div>
      <div className="card stack"><h3>How many people would it take?</h3>
        <label className="field">Right answers in version A: {base}%<input type="range" min={30} max={70} step={5} value={base} onChange={(e) => setBase(+e.target.value)} /></label>
        <label className="field">Improvement we hope for: {lift} points<input type="range" min={5} max={30} step={5} value={lift} onChange={(e) => setLift(+e.target.value)} /></label>
        <p aria-live="polite"><b style={{ font: "650 2rem/1 var(--display)" }}>{n}</b> people in each version</p>
        <div>{pts.map((p) => <div className="bar" key={p.l} style={{ gridTemplateColumns: "88px 1fr" }}><span className="lab small">+{p.l} points</span><div className="one"><span className="fill" style={{ width: `${Math.max(2, (p.n / max) * 78)}%`, background: p.l === lift ? "var(--series-a)" : "var(--line)" }} /><span className="val">{p.n}</span></div></div>)}</div>
        <p className="src">Two groups, 5% significance, 80% power, normal approximation. Our 16-person pilot cannot answer this question, so the A/B test belongs in the campus trial.</p></div>
    </div></section>);
}

export function Govern() {
  const two = evalData.second.results[2], rag = evalData.rag;
  return (<>
    <section className="stack" style={gap("1.2rem")}><h2>Model card</h2><p className="lede">What Fahm's AI is, what it was tested on and where it fails.</p>
      <div className="grid3 three">
        <div className="card stack" style={gap("0.4rem")}><h4>What it is</h4><p className="muted">A text classifier trained on {evalData.trainedOn} clauses we wrote, a keyword search over {rag.passages} law passages, and a fixed plan that runs them in order.</p></div>
        <div className="card stack" style={gap("0.4rem")}><h4>How it scored</h4><p className="muted">On {evalData.second.positives} new risky clauses it found {two.hit}, and wrongly flagged {two.falseAlarms.replace("/", " of ")} ordinary ones. The search put a correct passage in the top three for {rag.top3} of {rag.questions} questions.</p></div>
        <div className="card stack" style={gap("0.4rem")}><h4>Where it fails</h4><p className="muted">Unusual or informal wording, scans and photos, Arabic text, and anything about dates. It has not been tested on real contracts.</p></div>
      </div></section>
    <section className="stack" style={gap("1.2rem")}><h2>Who decides what</h2><div className="grid3 three">{LADDER.map((l, i) => <div key={l.level} className="card stack" style={{ ...gap("0.5rem"), background: i === 2 ? "var(--mark-soft)" : undefined }}><h3>{l.level}</h3><ul className="stack small" style={gap("0.3rem")}>{l.items.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
      <p className="muted"><b>Fahm will never:</b> {LIMITS.map((l) => l.charAt(0).toLowerCase() + l.slice(1)).join("; ")}.</p></section>
    <section className="stack" style={gap("1.2rem")}><h2>Risks and controls</h2><div className="card scroll"><table className="data"><thead><tr><th>Risk</th><th>Control</th><th>Owner</th></tr></thead><tbody>{RISKS.map((r) => <tr key={r.risk}><td><b>{r.risk}</b></td><td>{r.control}</td><td>{r.owner}</td></tr>)}</tbody></table></div></section>
    <section className="stack" style={gap("1.2rem")}><h2>Lessons from the TalentAI case</h2><p className="lede">In our class case, an AI recruiting tool cut screening time and made everything else worse. We asked its five questions of Fahm.</p>
      <div className="stack">{TALENT.map((t) => <details key={t.q} className="card"><summary>{t.q}</summary><p style={{ marginTop: "0.6rem" }}>{t.a}</p></details>)}</div></section>
  </>);
}
