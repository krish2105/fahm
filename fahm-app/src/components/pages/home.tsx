"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useReduced, useShell } from "../shell.tsx";
import { Contract3D, Journey3D, Stair3D } from "../three.tsx";
import { Bars } from "../charts.tsx";
import { BANDS, rentCap } from "../../lib/rent.ts";
import evalData from "../../../data/eval.json" with { type: "json" };

const MOMENTS = [
  { t: "Find a home", who: "Property portals", d: "Search, photos and prices are well served by property portals.", us: false },
  { t: "Pay to hold it", who: "Licence check", d: "You can look up an agent's licence, but pressure starts here. In one reported case a 23-year-old paid a Dh500 booking fee quickly, afraid of losing the room. The agent vanished.", us: false },
  { t: "Get the contract", who: "Private scanners, and Fahm", d: "Official advice is to read every clause. A few private scanners flag risky lines. We found none in the UAE that checks whether the tenant understood them. This is the moment Fahm works on, while terms can still change.", us: true },
  { t: "Sign", who: "DubaiNow", d: "The owner fills in the Ejari request. The tenant reviews, signs and pays in one go.", us: false },
  { t: "Live there", who: "Malik", d: "The Dubai Land Department's assistant answers general questions. We found nothing that says it reads your contract.", us: false },
  { t: "Dispute", who: "RDC and Fateen", d: "The Rental Disputes Centre settles cases. Its AI assistant, Fateen, launched on 8 December 2026. It helps once a dispute has begun.", us: false },
];
const rise = { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] as const } };
const pct = (n: number) => Math.round(n * 100);

/** The journey as a 3D path. On wide screens it stays in place while you scroll through the six moments. */
function Journey() {
  const box = useRef<HTMLElement>(null), still = useReduced();
  const [m, setM] = useState(2), [wide, setWide] = useState(false);
  useEffect(() => { const q = matchMedia("(min-width: 900px) and (min-height: 640px)"), f = () => setWide(q.matches); f(); q.addEventListener("change", f); return () => q.removeEventListener("change", f); }, []);
  const pin = wide && !still;
  const { scrollYProgress } = useScroll({ target: box, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => { if (pin) setM(Math.max(0, Math.min(5, Math.floor(v * 6)))); });
  const go = (i: number) => { const el = box.current; if (pin && el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + ((i + 0.5) / 6) * (el.offsetHeight - innerHeight), behavior: "smooth" }); else setM(i); };
  return (
    <section ref={box} className="section white journey" style={pin ? { height: "330vh", paddingBlock: 0 } : undefined}>
      <div className={pin ? "pin" : ""}><div className="wrap stack" style={{ "--gap": "1.1rem" } as React.CSSProperties}>
        <div className="head" style={{ marginBottom: 0 }}><h2>Official help mostly starts once you sign</h2><p className="lede">{pin ? "Scroll, or choose a moment, to see who helps the tenant there." : "Choose a moment to see who helps the tenant there."}</p></div>
        <div className="canvas3d" style={{ height: pin ? "min(40vh, 380px)" : 300 }}><Journey3D active={m} labels={MOMENTS.map((x) => x.t)} onPick={go} still={still} /></div>
        <div className="moments">{MOMENTS.map((x, i) => <button key={x.t} className={x.us ? "us" : ""} aria-pressed={m === i} onClick={() => go(i)}><b>{x.t}</b><span className="small">{x.who}</span></button>)}</div>
        <p className="lede" aria-live="polite" style={{ minHeight: "4.6em", maxWidth: "74ch" }}>{MOMENTS[m].d}</p>
      </div></div>
    </section>);
}

export function Home() {
  const { Link } = useShell();
  const still = useReduced();
  const [rent, setRent] = useState(60000), [avg, setAvg] = useState(80000);
  const cap = rentCap(rent, avg);
  useEffect(() => {
    if (still) return;
    let stop = () => {};
    import("lenis").then(({ default: Lenis }) => { const l = new Lenis({ autoRaf: true, lerp: 0.14 }); stop = () => l.destroy(); });
    return () => stop();
  }, [still]);
  const setBand = (i: number) => setRent(Math.round((avg * [1, 0.85, 0.75, 0.65, 0.5][i]) / 500) * 500);
  const res = evalData.second.results, rag = evalData.rag;

  return (<>
    <section className="hero">
      <div className="wrap">
        <div className="copy">
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}><span className="hl">Understand</span> it.<br />Then sign it.</motion.h1>
          <motion.p className="lede" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.12 }}>Renting your first home in Dubai? Fahm shows which lines of your contract can cost you, checks that you understood them, and helps you ask for changes before you sign.</motion.p>
          <motion.div className="row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25 }}><Link href="/check" className="btn">Check a contract <ArrowRight size={18} aria-hidden /></Link><Link href="/evidence" className="btn ghost">See the evidence</Link></motion.div>
          <p className="small muted">Works on sample contracts right away. Your text stays on this device in standard mode.</p>
        </div>
      </div>
      <div className="scene"><Contract3D still={still} /></div>
    </section>

    <Journey />

    <section className="section">
      <div className="wrap">
        <motion.div className="head" {...rise}><h2>Six checks, in the order you need them</h2></motion.div>
        <div className="grid2 two">
          {[
            ["Can this space be rented to you?", "Rooms and bed spaces have their own law since September 2026. Fahm asks who is renting it to you and what permit they hold."],
            ["What does the contract really say?", "Each risky line is quoted, explained in English, Hindi or Arabic, and set beside the rule it touches."],
            ["Did you understand it?", "Short scenarios with your own rent and deposit figures. You say how sure you are, then see the answer."],
            ["Is every promise in writing?", "List what the agent told you. Fahm finds the matching lines and writes a polite message asking for the rest."],
            ["Do the sums add up?", "Fahm adds up the cheques and checks percentages, which people in a hurry rarely do."],
            ["What does the law say?", "Ask a question. Fahm searches a small library of rules we checked, shows its sources, and says when it does not know."],
          ].map(([t, d], i) => <motion.article key={t} className="card" {...rise} transition={{ ...rise.transition, delay: i * 0.06 }}><div className="stack"><h3>{t}</h3><p className="muted">{d}</p></div></motion.article>)}
        </div>
      </div>
    </section>

    <section className="section white">
      <div className="wrap split top">
        <div className="stack" style={{ "--gap": "1.4rem" } as React.CSSProperties}>
          <h2>Can they raise the rent?</h2>
          <p className="lede">At renewal the law sets five steps. The step depends on how far your rent is below the official average.</p>
          <label className="field">Your yearly rent (AED)<input type="number" min={1000} step={500} value={rent} onChange={(e) => setRent(+e.target.value)} /></label>
          <label className="field">Average for similar homes (AED)<input type="number" min={1000} step={500} value={avg} onChange={(e) => setAvg(+e.target.value)} /></label>
          <div className="result ask" aria-live="polite" style={{ background: "var(--accent-soft)", borderColor: "#b9d9e8" }}>
            {!cap ? <p>Enter both amounts to see the limit.</p> : cap.cap === null ? <p>You are {cap.below.toFixed(1)}% below average, which falls between two steps in the decree. Use the official calculator.</p> : <><h3 style={{ color: "var(--accent-deep)" }}>Maximum increase: {cap.cap}%</h3><p>{cap.below > 0 ? `Your rent is ${cap.below.toFixed(0)}% below average.` : "Your rent is at or above average."} {cap.cap ? `New rent can be at most AED ${cap.maxRent!.toLocaleString("en-US")}, with 90 days' notice.` : "No increase is allowed."}</p></>}
          </div>
          <p className="src">Source: <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2013/Decree%20No.%20%2843%29%20of%202013%20Determining%20Rent%20Increase%20for%20Real%20Property.html" target="_blank" rel="noreferrer">Decree No. 43 of 2013</a>. The average must come from the <a href="https://dubailand.gov.ae/en/eservices/rental-index/" target="_blank" rel="noreferrer">official rental index</a>.</p>
        </div>
        <div className="stack">
          <div className="canvas3d"><Stair3D active={cap?.band ?? -1} labels={BANDS.map((b) => ({ cap: b.cap, label: b.label }))} onPick={setBand} /></div>
          <table className="data"><thead><tr><th>Your rent against average</th><th>Maximum increase</th></tr></thead><tbody>{BANDS.map((b, i) => <tr key={b.cap} style={i === cap?.band ? { background: "var(--mark-soft)" } : undefined}><td>{b.label}</td><td>{b.cap}%</td></tr>)}</tbody></table>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap split top">
        <div className="stack">
          <h2>Why this needs AI, and where it fails</h2>
          <p className="lede">Landlords can word the same risk in endless ways. After the model was finished, we wrote {evalData.second.positives} new risky clauses in unusual wording.</p>
          <p className="muted">Fixed keyword rules found {res[0].hit}. Our trained model found {res[2].hit}. It still missed {res[2].total - res[2].hit}, and wrongly flagged {res[2].falseAlarms.split("/")[0]} of {evalData.second.negatives} ordinary clauses. That is why Fahm shows what it could not check and never says “safe to sign”.</p>
          <p className="src">We wrote both the training and the test clauses, so expect lower scores on real contracts.</p>
        </div>
        <div className="card lift"><Bars title="Reworded risky clauses found" rows={[{ label: "Keyword rules only", values: { v: pct(res[0].recall) }, note: `${res[0].hit} of ${res[0].total} clauses` }, { label: "Rules and trained model", values: { v: pct(res[2].recall) }, note: `${res[2].hit} of ${res[2].total} clauses` }]} series={[{ key: "v", label: "Found", color: "var(--series-a)" }]} source={`Our own test, ${evalData.date}. Model trained on ${evalData.trainedOn} clauses. Law search: a correct passage in the top three for ${rag.top3} of ${rag.questions} questions.`} /></div>
      </div>
    </section>
  </>);
}
