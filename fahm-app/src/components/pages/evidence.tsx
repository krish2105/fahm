"use client";
import { useState } from "react";
import { Bars, Diverge } from "../charts.tsx";
import { Bars3DView } from "../three.tsx";
import evalData from "../../../data/eval.json" with { type: "json" };

const A = ({ h, children }: { h: string; children: React.ReactNode }) => <a href={h} target="_blank" rel="noreferrer">{children}</a>;
const GROUPS = ["Term follows the law", "Contract says nothing", "Term the law does not allow"], BEFORE = [3, 13, 22], AFTER = [2, 3, 5];
const pct = (n: number) => Math.round(n * 100);

const FACTS = [
  { n: "2,350", t: "rental cases settled by the RDC, January to September 2026, worth Dh401 million", c: "Settled, not filed. Six days is the average for these settled cases only.", h: "https://www.khaleejtimes.com/uae/legal/dubai-rental-disputes-settled-six-days-average-2026", s: "Khaleej Times" },
  { n: "142,122", t: "cases decided by the RDC from 2013 to the end of 2024", c: "Includes commercial leases. No yearly split by type was found.", h: "https://www.emaratalyoum.com/business/local/2025-02-27-1.1924238", s: "Emarat Al Youm" },
  { n: "Over 1 million", t: "tenancy contracts registered in Dubai in 2025", c: "Official sources give 1.38 million and 1.04 million. Both support “over 1 million”.", h: "https://dubailand.gov.ae/en/news-media/dubai-s-rental-sector-records-strong-growth-in-2025-underscoring-market-stability-and-the-strength-of-the-emirate-s-real-estate-ecosystem/", s: "Dubai Land Department" },
  { n: "1.77 million", t: "Dubai residents aged 20 to 34", c: "Our sum of two published age groups. Includes Emiratis.", h: "https://gulfnews.com/uae/dubais-population-boom-more-than-four-in-five-residents-are-aged-between-20-and-59-1.500688538", s: "Gulf News" },
];
const TOOLS: [string, string, boolean[]][] = [
  ["Fahm", "", [true, true, true, true, true]],
  ["RentShield UAE", "https://rentshielduae.com/scanner", [true, false, false, false, true]],
  ["TenderScan", "https://www.tenderscanai.com/tools/ejari-checker", [true, false, false, false, false]],
  ["Graysen", "https://www.graysen.ai/contract-review-dubai", [true, false, false, false, false]],
  ["Haqq (student project)", "https://github.com/Mohammad-Umar7/haqq-uae-tenant-agent", [true, false, false, false, true]],
  ["tenancy_audit (open source)", "https://github.com/AaditAg/tenancy_audit", [true, false, false, false, false]],
];
const COLS = ["Flags risky clauses", "Checks understanding", "Checks if a shared space may be let", "Turns promises into writing", "Drafts messages"];

export function Evidence() {
  const [view, setView] = useState<"3D" | "2D">("3D");
  const [f, setF] = useState(0);
  return (<>
    <section className="wrap section tight stack" style={{ "--gap": "2rem" } as React.CSSProperties}>
      <div className="head" style={{ marginBottom: 0 }}><h1 style={{ fontSize: "clamp(2.3rem, 5vw, 4rem)" }}>What the evidence says</h1><p className="lede">Every figure links to its source and says what it does not show.</p></div>
      <div className="split top">
        <ul className="stack" style={{ "--gap": "0.5rem" } as React.CSSProperties}>{FACTS.map((x, i) => <li key={x.n}><button className="opt" style={{ width: "100%" }} aria-pressed={f === i} onClick={() => setF(i)}><b style={{ font: "650 1.7rem/1.1 var(--display)", letterSpacing: "-0.02em" }}>{x.n}</b><span>{x.t}</span></button></li>)}</ul>
        <div className="card lift stack" aria-live="polite"><h3>Read this number with care</h3><p className="lede">{FACTS[f].c}</p><p><A h={FACTS[f].h}>{FACTS[f].s}</A></p><p className="small muted">We found no published survey of how many Dubai tenants read or understand their lease. Our interviews and pilot will add a first, small piece of evidence.</p></div>
      </div>
    </section>
    <section className="section white"><div className="wrap stack" style={{ "--gap": "1.5rem" } as React.CSSProperties}>
      <div className="head" style={{ marginBottom: 0, maxWidth: 920 }}><h2>People give in to terms the law does not allow, until someone shows them the rule</h2><p className="lede">405 Massachusetts residents imagined a landlord's mistake had destroyed their TV. The bars show how many would just pay for it themselves.</p></div>
      <div className="row between"><div className="legend"><span><i style={{ background: "var(--series-b)" }} />Not told the law</span><span><i style={{ background: "var(--series-a)" }} />Told the law clearly</span></div><div className="seg" role="group" aria-label="View">{(["3D", "2D"] as const).map((v) => <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>)}</div></div>
      {view === "3D" ? <div className="canvas3d" style={{ height: 480 }}><Bars3DView groups={GROUPS} series={[{ label: "Not told the law", color: "#d9731f", values: BEFORE }, { label: "Told the law clearly", color: "#00689d", values: AFTER }]} /></div>
        : <Bars title="Would just pay" max={25} rows={GROUPS.map((g, i) => ({ label: g, values: { a: BEFORE[i], b: AFTER[i] }, note: `${BEFORE[i]}% before, ${AFTER[i]}% after clear legal information` }))} series={[{ key: "a", label: "Not told the law", color: "var(--series-b)" }, { key: "b", label: "Told the law clearly", color: "var(--series-a)" }]} source="" />}
      <p className="src">Source: <A h="https://hnmcp.law.harvard.edu/wp-content/uploads/2019/08/Fisher-Sander-2019-Winner-Furth-Matzkin.pdf">Furth-Matzkin, 2019, study 3</A>. US residents in an imagined case, so this is a reason to test the idea in Dubai, not proof that it works here.</p>
      <p className="lede"><b>What we did with it:</b> every flagged line sits beside the rule and its source.</p>
    </div></section>
    <section className="section"><div className="wrap grid2 two">
      <div className="card"><Bars title="Questions and answers beat a plain link" max={70} rows={[{ label: "Link to terms only", values: { v: 42 }, note: "The comparison group" }, { label: "Help at the right moment", values: { v: 46 }, note: "Short explanations where they matter" }, { label: "Terms in a scroll box", values: { v: 54 }, note: "Full text shown on the page" }, { label: "Key terms with icons", values: { v: 57 } }, { label: "Key terms as questions", values: { v: 58 }, note: "The best format in this trial" }]} series={[{ key: "v", label: "Correct answers", color: "var(--series-a)" }]} source={<>Correct answers in UK online trials. <A h="https://www.bi.team/wp-content/uploads/2019/07/BIT_WEBCOMMERCE_GUIDE_DIGITAL.pdf">Behavioural Insights Team, 2019</A>.</>} /></div>
      <div className="card"><Diverge title="But a summary hides what it leaves out" rows={[{ label: "Summary table above long terms", up: 7, down: 7 }, { label: "Worked examples inside long terms", up: 10, down: 7 }]} source={<>Relative change in understanding. <A h="https://www.bi.team/wp-content/uploads/2019/07/Final-TCs-technical-report-July-2019-compressed.pdf">Behavioural Insights Team, 2019</A>. This is why Fahm keeps the full contract on screen and lists what it did not check.</>} /></div>
      <div className="card"><Bars title="Our model on unusual wording" rows={evalData.second.results.filter((r) => r.mode !== "Model only").map((r) => ({ label: r.mode, values: { v: pct(r.recall) }, note: `${r.hit} of ${r.total} found. ${r.falseAlarms.replace("/", " of ")} ordinary clauses wrongly flagged. Precision ${pct(r.precision)}%.` }))} series={[{ key: "v", label: "Risky clauses found", color: "var(--series-a)" }]} source={`${evalData.second.heldOut} clauses written after the model was frozen, scored once on ${evalData.date}. On our first set of ${evalData.heldOut} it found ${evalData.results[2].hit} of ${evalData.results[2].total}. We wrote every clause ourselves, so real contracts will score lower.`} /></div>
      <div className="card"><Bars title="Law search: does it find the right passage?" max={100} rows={[{ label: "Right passage first", values: { v: Math.round((evalData.rag.top1 / evalData.rag.questions) * 100) }, note: `${evalData.rag.top1} of ${evalData.rag.questions} questions` }, { label: "Right passage in top three", values: { v: Math.round((evalData.rag.top3 / evalData.rag.questions) * 100) }, note: `${evalData.rag.top3} of ${evalData.rag.questions} questions` }, { label: "Stayed silent when off-topic", values: { v: Math.round((evalData.rag.stayedSilent / evalData.rag.offTopic) * 100) }, note: `${evalData.rag.stayedSilent} of ${evalData.rag.offTopic} unrelated questions` }]} series={[{ key: "v", label: "Share of questions", color: "var(--series-a)" }]} source={`Keyword search over ${evalData.rag.passages} passages. ${evalData.rag.questions} renter questions and ${evalData.rag.offTopic} unrelated ones, written after the settings were fixed and scored once.`} /></div>
      <div className="card stack"><h3>AI can raise confidence without understanding</h3><p>TermSight, an AI reading aid for terms of service, was tested with 20 people. They scored 2.00 of 6 with it and 2.15 without, yet rated their own understanding higher.</p><p className="muted">So Fahm asks how sure you are before it shows the answer, and our pilot compares confidence with accuracy.</p><p className="src"><A h="https://arxiv.org/html/2506.12332v2">TermSight, arXiv 2506.12332</A></p></div>
    </div></section>
    <section className="section white"><div className="wrap stack" style={{ "--gap": "1.2rem" } as React.CSSProperties}><h2>What already exists in the UAE</h2><p className="lede">We read public pages on 17 December 2026. We did not test the products. “Not found” means their pages do not mention it.</p>
      <div className="scroll"><table className="data"><thead><tr><th>Tool</th>{COLS.map((c) => <th key={c}>{c}</th>)}</tr></thead><tbody>{TOOLS.map(([n, h, v]) => <tr key={n} style={n === "Fahm" ? { background: "var(--mark-soft)" } : undefined}><td>{h ? <A h={h}>{n}</A> : <b>{n}</b>}</td>{v.map((x, i) => <td key={i}>{x ? <b>Yes</b> : <span className="muted">{n.startsWith("tenancy") && i === 2 ? "Unverified note only" : "Not found"}</span>}</td>)}</tr>)}</tbody></table></div>
      <p className="src">General tools such as ChatGPT can also read a lease if a tenant pastes it in. Outside the UAE, <A h="https://github.com/navparthiban/legal-simplifier">ClearSign</A> has a before-and-after quiz for any document.</p></div></section>
  </>);
}
