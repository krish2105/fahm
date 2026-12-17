"use client";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Shot, useReduced, useShell, useStored } from "../shell.tsx";
import { Map3D } from "../three.tsx";
import { RULES } from "../../lib/rules.ts";
import { CARDS, FIVE_WH, HMW, IDEAS, JTBD, LINKS, NODES, PERSONAS } from "../../lib/process-data.ts";

import { AbTest, Analogies, Assume, Envision, Govern, Hills, JourneyMap, Scamper } from "./boards.tsx";
const STAGES = ["Empathise", "Define", "Envision", "Ideate", "Prototype", "Test", "Govern"] as const;
const gap = (g: string) => ({ "--gap": g }) as React.CSSProperties;

export function Process() {
  const [s, setS] = useState(0);
  return (
    <div className="wrap section tight stack" style={gap("2rem")}>
      <div className="head" style={{ marginBottom: 0 }}><h1 style={{ fontSize: "clamp(2.3rem, 5vw, 4rem)" }}>How we got here</h1><p className="lede">Seven stages, following our course: observe, frame, envision, solve, prototype, test and govern. Yellow labels mark what our interviews still have to confirm.</p></div>
      <div className="seg" role="tablist" aria-label="Stages" style={{ justifySelf: "start" }}>{STAGES.map((x, i) => <button key={x} role="tab" aria-selected={s === i} onClick={() => setS(i)}>{x}</button>)}</div>
      <motion.div key={s} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="stack" style={gap("2.5rem")}>
        {s === 0 && <><Empathise /><JourneyMap /><Analogies /></>}{s === 1 && <><Define /><Hills /></>}{s === 2 && <Envision />}{s === 3 && <><Scamper /><Ideate /></>}{s === 4 && <Prototype />}{s === 5 && <><Test /><AbTest /></>}{s === 6 && <Govern />}
      </motion.div>
    </div>);
}

function Empathise() {
  const [p, setP] = useState(0), [n, setN] = useState("renter"), [list, setList] = useState(false);
  const still = useReduced(), x = PERSONAS[p], node = NODES.find((k) => k.id === n)!;
  return (<>
    <section className="stack" style={gap("1.2rem")}>
      <div className="row between"><h2>Three extreme users</h2><Assume /></div>
      <div className="seg" role="group" aria-label="Persona" style={{ justifySelf: "start" }}>{PERSONAS.map((k, i) => <button key={k.id} aria-pressed={p === i} onClick={() => setP(i)}>{k.name}</button>)}</div>
      <div className="split top">
        <div className="stack">
          <Shot name={x.img} alt={`Illustrated portrait: ${x.name}`} ratio="4 / 3" />
          <p className="lede">{x.who}</p>
          <div className="card stack" style={gap("0.5rem")}><h4>What was reported</h4><p>{x.seen}</p><a className="small" href={x.src[1]} target="_blank" rel="noreferrer">{x.src[0]}</a></div>
        </div>
        <div className="board"><div className="grid2" style={{ gap: "0.9rem", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 190px), 1fr))" }}>
          {Object.entries(x.map).map(([k, v], i) => <div key={k} className={"note " + ["", "b", "", "b"][i]} style={{ cursor: "default" }}><b>{k}</b><br />{v}</div>)}
          <div className="note p" style={{ cursor: "default" }}><b>Pain</b><br />{x.pain}</div><div className="note g" style={{ cursor: "default" }}><b>Gain</b><br />{x.gain}</div></div></div>
      </div>
    </section>
    <section className="stack" style={gap("1.2rem")}>
      <div className="row between"><h2>Who shapes the signing</h2><button className="btn ghost sm" onClick={() => setList(!list)}>{list ? "Show 3D map" : "Show list"}</button></div>
      <div className="split top" style={{ gridTemplateColumns: undefined }}>
        {list ? <div className="scroll card"><table className="data"><thead><tr><th>Who</th><th>Group</th><th>Wants</th><th>Influence</th></tr></thead><tbody>{NODES.map((k) => <tr key={k.id}><td>{k.name}</td><td>{k.group}</td><td>{k.want}</td><td>{k.power}</td></tr>)}</tbody></table></div>
          : <div className="canvas3d" style={{ height: 480 }}><Map3D nodes={NODES} links={LINKS} active={n} onPick={setN} still={still} /></div>}
        <div className="stack"><div className="card lift stack" aria-live="polite"><span className="flag plain" style={{ justifySelf: "start" }}>{node.group}</span><h3>{node.name}</h3><p><b>Wants.</b> {node.want}</p><p><b>Influence.</b> {node.power}</p></div>
          <div className="legend"><span><i style={{ background: "var(--accent)" }} />Information</span><span><i style={{ background: "var(--conflict)" }} />Possible conflict (dashed)</span><span><i style={{ background: "#7f93a3" }} />Rules and oversight</span></div>
          <p className="muted">The person explaining the contract may be paid when it is signed. Nobody in the room is responsible for the renter understanding it.</p></div>
      </div>
    </section>
    <section className="stack" style={gap("1.2rem")}><h2>5WH interview guide</h2><p className="lede">We ask about the day they signed, not whether they “read contracts”. People overstate their own reading.</p>
      <div className="grid3 three">{FIVE_WH.map((w) => <div key={w.q} className="card stack" style={gap("0.5rem")}><h3>{w.q}?</h3><p>“{w.ask}”</p><p className="small muted">{w.why}</p></div>)}</div></section>
  </>);
}

function Define() {
  const [j, setJ] = useState(2);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const lanes = [["broad", "Too broad"], ["right", "Just right"], ["narrow", "Too narrow"]] as const;
  const left = HMW.filter((h) => !placed[h.t]);
  return (<>
    <section className="stack" style={gap("1.2rem")}><h2>The job is the home, not the contract</h2>
      <div className="seg" role="group" aria-label="Rounds" style={{ justifySelf: "start" }}>{JTBD.map((x, i) => <button key={x.round} aria-pressed={j === i} onClick={() => setJ(i)}>{x.round}</button>)}</div>
      <div className="board"><p style={{ font: "600 clamp(1.4rem, 3vw, 2.2rem)/1.3 var(--display)", letterSpacing: "-0.015em" }}>When <span className="hl">{JTBD[j].when}</span>, I want <span className="hl">{JTBD[j].want}</span>, so {JTBD[j].so}.</p><p className="muted" style={{ marginTop: "1rem" }}>{JTBD[j].learn}</p></div></section>
    <section className="stack" style={gap("1.2rem")}><div className="row between"><h2>Sort the questions</h2>{left.length < HMW.length && <button className="btn ghost sm" onClick={() => setPlaced({})}>Start again</button>}</div>
      <p className="lede">{left.length ? "Where does each How Might We question belong? Choose a lane." : "Sorted. The highlighted question became our brief."}</p>
      {left[0] && <div className="card lift stack"><h3>{left[0].t}</h3><div className="row">{lanes.map(([id, n]) => <button key={id} className="btn ghost sm" onClick={() => setPlaced({ ...placed, [left[0].t]: id })}>{n}</button>)}<span className="small muted">{left.length} left</span></div></div>}
      <div className="funnel">{lanes.map(([id, n]) => <div key={id} className="lane"><h4>{n}</h4>{HMW.filter((h) => placed[h.t] && h.lane === id).map((h) => <motion.div layout key={h.t} className={"note " + (id === "right" ? "" : "b")} style={{ cursor: "default" }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>{h.t}<br /><span className="small">{placed[h.t] !== h.lane ? "We placed it here. " : ""}{h.why}</span></motion.div>)}</div>)}</div></section>
    <section className="stack" style={gap("1rem")}><h2>Final problem statement</h2><div className="card lift"><p style={{ font: "560 clamp(1.2rem, 2.2vw, 1.6rem)/1.45 var(--display)" }}>How might we redesign the moment between receiving and signing a tenancy contract, for young expat renters in Dubai, so that they can spot, understand and question the terms that could cost them their deposit or home, taking into account time pressure, second-language reading and the belief that everything written is binding?</p></div></section>
  </>);
}

function Ideate() {
  const wall = useRef<HTMLDivElement>(null);
  const [f, setF] = useState<"All" | "Core" | "Supporting step" | "Parked">("All");
  const tone = { Core: "", "Supporting step": "b", Parked: "p" };
  return (<>
    <section className="stack" style={gap("1.2rem")}><h2>The shortlist: seven ideas, three at the core</h2><p className="lede">Higher means more original in the UAE. Further right means better evidence. Drag the notes to argue with us.</p>
      <div className="seg" role="group" aria-label="Filter" style={{ justifySelf: "start" }}>{(["All", "Core", "Supporting step", "Parked"] as const).map((x) => <button key={x} aria-pressed={f === x} onClick={() => setF(x)}>{x}</button>)}</div>
      <div className="board scroll"><div ref={wall} style={{ position: "relative", height: 520, minWidth: 820 }}>
        {IDEAS.map((i, n) => { const same = IDEAS.slice(0, n).filter((k) => k.original === i.original && k.proof === i.proof).length; return (
          <motion.div key={i.t} drag dragConstraints={wall} dragMomentum={false} whileDrag={{ scale: 1.04, zIndex: 9 }} className={"note " + tone[i.keep]} style={{ position: "absolute", width: 190, left: `${i.proof * 25 + 1}%`, top: `${(3 - i.original) * 172 + same * 158 + 4}px`, opacity: f === "All" || f === i.keep ? 1 : 0.2 }}><b>{i.t}</b><br /><span className="small">{i.note}</span></motion.div>); })}
      </div><div className="row between small muted" style={{ minWidth: 820 }}><span>Less evidence</span><span>More evidence</span></div></div>
      <p className="small muted">Scores from 0 to 3 are our own judgement, based on the tools and studies listed on the Evidence page.</p></section>
  </>);
}

function Prototype() {
  const { Link } = useShell();
  const story = [["story-1", "The room looks good", "The agent says two other people want it today."], ["story-2", "The contract arrives", "Two pages on a phone, with extra terms at the end."], ["story-3", "Fahm slows the moment", "It says who may rent the room out, and which lines can cost money."], ["story-4", "The renter asks first", "One message gets the deposit and the promises in writing."]];
  return (<>
    <section className="stack" style={gap("1.2rem")}><h2>The moment we design for</h2><div className="split"><Shot name="moment" alt="A renter at a table pauses over a contract with one line highlighted, while an agent holds out a pen" ratio="16 / 9" /><p className="lede">The contract is on the table and the pen is offered. Everything Fahm does has to fit into these few minutes.</p></div></section>
    <section className="stack" style={gap("1.2rem")}><h2>Storyboard</h2><div className="grid3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))" }}>{story.map(([img, t, d], i) => <article key={t} className="card stack" style={gap("0.7rem")}><Shot name={img} alt={t + ". " + d} ratio="1 / 1" /><h3>{i + 1}. {t}</h3><p className="muted">{d}</p></article>)}</div></section>
    <section className="stack" style={gap("1.2rem")}><h2>How it works</h2><p className="lede">A fixed plan runs these steps in order and shows its work. With an AI key, Claude can choose the steps and write the answers instead.</p>
      <ol className="grid3 three">{[["Hide personal details", "Names, ID, phone and email are masked on the device."], ["Rules and trained model", `${RULES.length} cited rules catch standard wording. A model trained on our own clauses reads for meaning.`], ["Self-check and sums", "A second method must agree with each flag. Plain code adds up the cheques."], ["Law search", "Finds related passages in a small library we checked, and stays silent when nothing fits."], ["Understanding check", "Questions use figures from the contract, with fixed answers."], ["Stop and hand over", "Fahm lists what is open and what it could not check. The renter decides."]].map(([t, d]) => <li key={t} className="card stack" style={gap("0.4rem")}><h3>{t}</h3><p className="muted">{d}</p></li>)}</ol>
      <div><Link href="/check" className="btn">Try the prototype</Link></div></section>
  </>);
}

function Test() {
  const { Link } = useShell();
  const [a, setA] = useStored<{ plain: string[]; fahm: string[] }>("fahm-cards", { plain: [], fahm: [] });
  const tog = (k: "plain" | "fahm", c: string) => setA({ ...a, [k]: a[k].includes(c) ? a[k].filter((x) => x !== c) : a[k].length < 5 ? [...a[k], c] : a[k] });
  return (<>
    <section className="stack" style={gap("1.2rem")}><h2>Emotional Response Cards</h2><p className="lede">Each tester picks up to five words for the plain contract and five for Fahm. Your choices stay on this device.</p>
      <div className="grid2">{(["plain", "fahm"] as const).map((k) => <div key={k} className="board stack"><h3>{k === "plain" ? "The plain contract felt" : "Fahm felt"}</h3><div className="row">{CARDS.map((c) => <button key={c} className="btn ghost sm" aria-pressed={a[k].includes(c)} style={a[k].includes(c) ? { background: "var(--mark)", borderColor: "#dcc23f" } : undefined} onClick={() => tog(k, c)}>{c}</button>)}</div><p className="small muted">{a[k].length} of 5 chosen</p></div>)}</div>
      <p className="muted">Feelings are not proof of understanding. In a US study, an AI reading aid made people feel better about a text without improving comprehension, so we measure both.</p></section>
    <section className="stack" style={gap("1rem")}><h2>The pilot</h2><p className="lede">Sixteen people each review two matched fictional contracts, one with Fahm and one without, in balanced order.</p><div><Link href="/pilot" className="btn">Open the pilot recorder</Link></div></section>
  </>);
}
