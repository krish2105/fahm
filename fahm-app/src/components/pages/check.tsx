"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bot, Check as Tick, CircleHelp, Copy, FileUp, MessageCircle, OctagonAlert, Printer, TriangleAlert, X } from "lucide-react";
import { useShell } from "../shell.tsx";
import type { Analysis, Finding, Flag, Lang, Situation } from "../../lib/types.ts";
import { runAgent, LIMITS, type AgentRun } from "../../lib/agent.ts";
import { PASSAGE } from "../../lib/corpus.ts";
import { Tower3D } from "../three.tsx";
import { SAMPLES } from "../../lib/samples.ts";
import { RULE, FLAG_LABEL } from "../../lib/rules.ts";
import { checkLetting } from "../../lib/letting.ts";
import { buildQuiz } from "../../lib/quiz.ts";
import { buildMessage, PROMISE_IDEAS, relatedClauses } from "../../lib/promises.ts";
import { answer, SUGGESTED, type Answer } from "../../lib/chat.ts";
import { OFFICIAL_CHECKS } from "../../lib/sources.ts";

interface Result { text: string; a: Analysis; hidden: { kind: string; count: number }[]; run: AgentRun }
const STEPS = ["Your situation", "Your contract", "What it says", "Did you get it?", "Promises", "Before you sign"];
const ICON = { conflict: OctagonAlert, costly: TriangleAlert, normal: Tick };
export const FlagTag = ({ flag }: { flag: Flag }) => { const I = ICON[flag]; return <span className={"flag " + flag}><I size={15} aria-hidden />{FLAG_LABEL[flag]}</span>; };
const ORDER: Flag[] = ["conflict", "costly", "normal"];

function Opt({ on, title, sub, pick }: { on: boolean; title: string; sub?: string; pick: () => void }) {
  return <button type="button" className="opt" aria-pressed={on} onClick={pick}><b>{title}</b>{sub && <span>{sub}</span>}</button>;
}

export function Check() {
  const { offline } = useShell();
  const [step, setStep] = useState(0);
  const [sit, setSit] = useState<Situation>({ space: "flat", lessor: "owner", permit: "unsure" });
  const [raw, setRaw] = useState("");
  const [sampleId, setSampleId] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [drag, setDrag] = useState(false);
  const [pick, setPick] = useState<string | null>(null);
  const [lang, setLang] = useState<Lang>("en");
  const [asks, setAsks] = useState<string[]>([]);
  const [promises, setPromises] = useState<string[]>([]);
  const [replies, setReplies] = useState<Record<string, { choice: number; sure: number }>>({});
  const [ai, setAi] = useState(false), [useAi, setUseAi] = useState(false), [busy, setBusy] = useState(false), [err, setErr] = useState("");
  const [toast, setToast] = useState("");
  const top = useRef<HTMLDivElement>(null);
  const letting = checkLetting(sit);
  const quiz = useMemo(() => (result ? buildQuiz(result.a, sit) : []), [result, sit]);

  useEffect(() => { if (!offline) fetch("/api/status").then((r) => r.json()).then((d) => setAi(!!d.ai)).catch(() => {}); }, [offline]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 2200); return () => clearTimeout(t); }, [toast]);
  const go = (n: number) => { setStep(n); requestAnimationFrame(() => { window.scrollTo({ top: 0 }); top.current?.focus(); }); };
  const copy = async (t: string) => { try { await navigator.clipboard.writeText(t); setToast("Copied"); } catch { setToast("Select the text and copy it"); } };

  const loadSample = (id: string) => { const s = SAMPLES.find((x) => x.id === id)!; setSampleId(id); setRaw(s.text); setSit(s.situation); setErr(""); };
  async function readFile(f?: File) {
    if (!f) return;
    setErr("");
    try {
      if (f.type === "application/pdf" || f.name.endsWith(".pdf")) {
        const { pdfText } = await import("../../lib/pdf.ts");
        const t = await pdfText(f);
        if (t.trim().length < 80) { setErr("This PDF has no readable text, so it may be a scan. Open it, copy the text and paste it here."); return; }
        setRaw(t);
      } else if (f.name.toLowerCase().endsWith(".docx")) {
        const { docxText } = await import("../../lib/docx.ts");
        const t = docxText(new Uint8Array(await f.arrayBuffer()));
        if (t.trim().length < 80) { setErr("This Word file has no readable text. Copy the text and paste it here."); return; }
        setRaw(t);
      } else if (/\.(png|jpe?g|heic|webp)$/i.test(f.name)) { setErr("Fahm cannot read photos or scans yet. Type or paste the text, or use a Word or text-based PDF file."); return; }
      else setRaw(await f.text());
      setSampleId(null);
    } catch { setErr(offline ? "That file could not be read. Use a Word (.docx) or .txt file, or paste the text." : "That file could not be read. Use a Word (.docx), text-based PDF or .txt file, or paste the text."); }
  }
  async function run(as: Situation = sit) {
    const agent = runAgent(raw, as), a = agent.analysis, m = { text: agent.text, hidden: agent.hidden };
    if (!a.clauses.some((c) => c.ref)) { setErr("I could not find separate terms in this text. Put each term on its own line, then try again."); return; }
    if (useAi && ai) {
      setBusy(true);
      try {
        const r = await fetch("/api/analyse", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: m.text, situation: as }) });
        const d = (await r.json()) as { findings?: Finding[]; error?: string };
        if (!r.ok) throw new Error(d.error);
        const seen = new Set(a.findings.map((f) => f.clauseId + f.ruleId));
        (d.findings ?? []).forEach((f) => { if (!seen.has(f.clauseId + f.ruleId)) a.findings.push(f); });
        a.findings.sort((x, y) => x.clauseId - y.clauseId);
      } catch { setToast("Claude did not answer. Showing the built-in check."); }
      setBusy(false);
    }
    setErr(""); setResult({ text: m.text, a, hidden: m.hidden, run: agent }); setReplies({}); setAsks([]);
    const first = ORDER.flatMap((f) => a.findings.filter((x) => x.flag === f))[0];
    setPick(first ? first.clauseId + first.ruleId : null);
    go(2);
  }

  const sample = SAMPLES.find((s) => s.id === sampleId);
  const done = (i: number) => (i === 0 ? step > 0 : i === 1 ? !!result : i === 2 ? !!result && step > 2 : i === 3 ? quiz.length > 0 && quiz.every((q) => replies[q.id]) : i === 4 ? promises.length > 0 : false);
  const addAsk = (q: string) => setAsks(asks.includes(q) ? asks.filter((x) => x !== q) : [...asks, q]);

  return (
    <div className="wrap flow">
      <nav className="steps" aria-label="Steps">{STEPS.map((s, i) => <button key={s} className={done(i) ? "done" : ""} aria-current={step === i ? "step" : undefined} disabled={i > 1 && !result} onClick={() => go(i)}><i>{done(i) && step !== i ? <Tick size={16} aria-label="Done" /> : i + 1}</i>{s}</button>)}</nav>
      <div ref={top} tabIndex={-1} style={{ outline: "none", minWidth: 0 }}>
        <AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="stack" style={{ "--gap": "1.6rem" } as React.CSSProperties}>

          {step === 0 && <>
            <div className="stack"><h2>What are you renting?</h2><p className="lede">Rooms and bed spaces follow a different law from whole homes, so this comes first.</p></div>
            <fieldset className="opts"><legend>The space</legend>
              <Opt on={sit.space === "flat"} title="A whole home" sub="Studio, flat or villa" pick={() => setSit({ ...sit, space: "flat" })} />
              <Opt on={sit.space === "room"} title="A room" sub="In a home shared with others" pick={() => setSit({ ...sit, space: "room" })} />
              <Opt on={sit.space === "bed"} title="A bed space" sub="In a shared room" pick={() => setSit({ ...sit, space: "bed" })} /></fieldset>
            <fieldset className="opts"><legend>Who is renting it to you?</legend>
              <Opt on={sit.lessor === "owner"} title="The owner" sub="Or someone with a power of attorney" pick={() => setSit({ ...sit, lessor: "owner" })} />
              <Opt on={sit.lessor === "company"} title="A company" sub="With its own licence" pick={() => setSit({ ...sit, lessor: "company" })} />
              <Opt on={sit.lessor === "tenant"} title="Another tenant" sub="They rent the home themselves" pick={() => setSit({ ...sit, lessor: "tenant" })} />
              <Opt on={sit.lessor === "unsure"} title="I'm not sure" pick={() => setSit({ ...sit, lessor: "unsure" })} /></fieldset>
            {sit.space !== "flat" && sit.lessor !== "tenant" && <fieldset className="opts"><legend>Have you seen a shared housing permit?</legend>
              <Opt on={sit.permit === "yes"} title="Yes" sub="I have seen it" pick={() => setSit({ ...sit, permit: "yes" })} />
              <Opt on={sit.permit === "no"} title="No" sub="They said there isn't one" pick={() => setSit({ ...sit, permit: "no" })} />
              <Opt on={sit.permit === "unsure"} title="I haven't asked" pick={() => setSit({ ...sit, permit: "unsure" })} /></fieldset>}
            <div className={"result " + letting.tone} aria-live="polite"><h3>{letting.headline}</h3><p>{letting.detail}</p><div><b>Ask:</b><ul className="stack" style={{ "--gap": "0.3rem" } as React.CSSProperties}>{letting.asks.map((a) => <li key={a}>“{a}”</li>)}</ul></div></div>
            <div className="row"><button className="btn" onClick={() => go(1)}>Continue to your contract</button></div>
          </>}

          {step === 1 && <>
            <div className="stack"><h2>Add your contract</h2><p className="lede">Try a sample, paste the text, or open a PDF. Names, ID, phone and email are hidden before anything is checked.</p></div>
            <div className="opts">{SAMPLES.map((s) => <Opt key={s.id} on={sampleId === s.id} title={s.name} sub={s.blurb} pick={() => loadSample(s.id)} />)}</div>
            <label className={"drop" + (drag ? " over" : "")} onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); readFile(e.dataTransfer.files?.[0]); }}>
              <FileUp size={22} aria-hidden /><span><b>Drop a file here, or choose one.</b> {offline ? "Word (.docx) or .txt." : "Word (.docx), PDF or .txt."} It is read on this device.</span>
              <input type="file" accept={offline ? ".docx,.txt" : ".pdf,.docx,.txt"} className="sr" onChange={(e) => { readFile(e.target.files?.[0]); e.target.value = ""; }} />
            </label>
            <label className="field">Contract text<textarea className="contract" value={raw} onChange={(e) => { setRaw(e.target.value); setSampleId(null); }} placeholder={"1. The contract period is one year…\n2. The annual rent is AED…"} spellCheck={false} /></label>
            {err && <p className="flag conflict" role="alert" style={{ whiteSpace: "normal" }}>{err}</p>}
            <div className="row">
              <button className="btn" onClick={() => run()} disabled={raw.trim().length < 40 || busy}>{busy ? "Checking…" : "Check this contract"}</button>
              {ai && <label className="row small"><input type="checkbox" checked={useAi} onChange={(e) => setUseAi(e.target.checked)} /> Also ask Claude. The text above is sent to Anthropic with the details hidden.</label>}
            </div>
            <p className="small muted">{useAi && ai ? "With Claude on, the masked text leaves this device." : "Standard check: our rules and trained model run on this device. Nothing is uploaded or saved."} Hiding is automatic but not perfect, so remove anything private you can see.</p>
          </>}

          {step === 2 && result && <Findings {...{ result, pick, setPick, lang, setLang, asks, addAsk, sample, shared: sit.space !== "flat" }} next={() => go(3)} asRoom={() => { const n = { ...sit, space: "room" as const }; setSit(n); run(n); }} />}
          {step === 3 && result && <Quiz {...{ quiz, replies, setReplies }} openRule={(id) => { const f = result.a.findings.find((x) => x.ruleId === id); if (f) { setPick(f.clauseId + f.ruleId); go(2); } }} next={() => go(4)} />}
          {step === 4 && result && <Promises {...{ promises, setPromises, result, asks, setAsks, copy }} next={() => go(5)} />}
          {step === 5 && result && <Ready {...{ result, sit, asks, promises, quiz, replies, copy }} />}
        </motion.div></AnimatePresence>
      </div>
      {result && <Chat a={result.a} s={sit} ai={ai && useAi} text={result.text} />}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}

function Findings({ result, pick, setPick, lang, setLang, asks, addAsk, sample, shared, next, asRoom }: { result: Result; asRoom: () => void; pick: string | null; setPick: (s: string) => void; lang: Lang; setLang: (l: Lang) => void; asks: string[]; addAsk: (q: string) => void; sample?: (typeof SAMPLES)[number]; shared: boolean; next: () => void }) {
  const { a, text, run } = result;
  const [view, setView] = useState<"Text" | "3D">("Text");
  const refs = [...new Set(a.clauses.filter((c) => c.ref).map((c) => c.ref))];
  const rank = { conflict: 3, costly: 2, normal: 1 };
  const tower = refs.map((ref) => { const fs = a.findings.filter((f) => a.clauses[f.clauseId].ref === ref).sort((x, y) => rank[y.flag] - rank[x.flag]); return fs[0] ? { key: fs[0].clauseId + fs[0].ruleId, ref, flag: fs[0].flag, title: RULE[fs[0].ruleId].title } : { key: "t" + ref, ref, flag: "none" as const, title: "" }; });
  const n = (f: Flag) => a.findings.filter((x) => x.flag === f).length;
  const cur = a.findings.find((f) => f.clauseId + f.ruleId === pick);
  const rule = cur && RULE[cur.ruleId];
  const card = useRef<HTMLDivElement>(null);
  // On small screens the explanation sits below the contract, so bring it into view
  const choose = (key: string) => { setPick(key); if (innerWidth <= 1060) requestAnimationFrame(() => card.current?.scrollIntoView({ block: "start", behavior: "smooth" })); };
  const parts: React.ReactNode[] = [];
  let at = 0;
  for (const c of a.clauses) {
    const f = a.findings.find((x) => x.clauseId === c.id);
    if (!f) continue;
    parts.push(text.slice(at, c.start));
    const key = f.clauseId + f.ruleId;
    parts.push(<span key={key} role="button" tabIndex={0} className={"clause " + f.flag} aria-pressed={pick === key} onClick={() => choose(key)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(key); } }} title={FLAG_LABEL[f.flag]}>{text.slice(c.start, c.end)}</span>);
    at = c.end;
  }
  parts.push(text.slice(at));
  const found = sample ? sample.planted.filter((p) => a.findings.some((f) => f.ruleId === p)).length : 0;
  return (<>
    <div className="stack"><h2>What your contract says</h2>
      <div className="row"><span className="flag conflict">{n("conflict")} conflict with the law</span><span className="flag costly">{n("costly")} legal but costly</span><span className="flag normal">{n("normal")} normal</span><span className="flag plain">{a.missing.length} missing</span></div>
      <p className="muted">Select a highlighted line to see what it means.{result.hidden.length > 0 && ` Hidden before checking: ${result.hidden.map((h) => (h.kind === "Emirates ID" || h.kind === "IBAN" ? h.kind : h.kind.toLowerCase())).join(", ")}.`}</p></div>
    {run.looksShared && <div className="result ask" role="status"><h3>Is this a room or bed space?</h3><p>The contract reads like a room agreement, but you chose a whole home. Rooms follow a different law.</p><div><button className="btn sm" onClick={asRoom}>Check it as a room</button></div></div>}
    <AgentLog run={run} />
    <div className="row between"><span className="small muted">{view === "3D" ? "Each block is one term. The further it stands out, the more it matters. Drag to turn it." : "Highlighted lines are the ones to look at."}</span><div className="seg" role="group" aria-label="View">{(["Text", "3D"] as const).map((v) => <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>{v === "Text" ? "Contract" : "3D view"}</button>)}</div></div>
    <div className="desk">
      {view === "3D" ? <div className="canvas3d" style={{ height: 620 }}><Tower3D items={tower} active={pick} onPick={setPick} /></div> : <div className="sheet" tabIndex={0} aria-label="Contract text">{parts}</div>}
      <div className="side">
        <div ref={card} className="card lift" aria-live="polite" style={{ scrollMarginTop: 84 }}>
          {rule && cur ? <div className="stack" style={{ "--gap": "0.9rem" } as React.CSSProperties}>
            <div className="row between"><FlagTag flag={cur.flag} /><div className="seg" role="group" aria-label="Language">{(["en", "hi", "ar"] as const).map((l) => <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{{ en: "English", hi: "हिन्दी", ar: "العربية" }[l]}</button>)}</div></div>
            <h3>{rule.title}</h3>
            <p className="quote">{cur.quote}</p>
            <p lang={lang} className={lang === "ar" ? "lang-ar" : ""}>{rule.plain[lang]}</p>
            {lang !== "en" && <p className="small muted">Machine-written translation. A native speaker still needs to check it.</p>}
            <div className="small"><b>The rule.</b> {rule.law} <a href={rule.source.url} target="_blank" rel="noreferrer">{rule.source.label}</a>{rule.source.kind === "secondary" && " (not an official source)"}</div>
            <div className="small muted"><b>How settled is this?</b> {rule.settled}</div>
            {cur.by === "model" && <p className="small flag assume" style={{ whiteSpace: "normal" }}>{cur.weak ? "Low confidence. The model flagged this, but its self-check found only a weak match. Judge it yourself." : "Found by the trained model from unusual wording. Read the line yourself."}</p>}
            {cur.near && cur.by !== "claude" && <details className="small"><summary>Why Fahm flagged this</summary><p className="muted" style={{ marginTop: 6 }}>It is close to a clause Fahm learned from: “{cur.near}”</p>{cur.related && cur.related.length > 0 && <p style={{ marginTop: 6 }}>Related in the law library: {cur.related.map((id, i) => <span key={id}>{i > 0 && "; "}<a href={PASSAGE[id].source.url} target="_blank" rel="noreferrer">{PASSAGE[id].title}</a></span>)}</p>}</details>}
            {cur.by === "claude" && <p className="small flag assume" style={{ whiteSpace: "normal" }}>Found by Claude. Read the line yourself.</p>}
            <div className="stack" style={{ "--gap": "0.5rem" } as React.CSSProperties}><b>You could ask</b><p>“{rule.ask}”</p><div><button className={"btn sm" + (asks.includes(rule.ask) ? " ghost" : "")} onClick={() => addAsk(rule.ask)}>{asks.includes(rule.ask) ? "Remove from my message" : "Add to my message"}</button></div></div>
          </div> : <p>No highlighted lines. That does not mean the contract is safe. Check the two lists below.</p>}
        </div>
        {run.sums.length > 0 && <div className="card" style={{ borderColor: "#eed7af", background: "var(--costly-soft)" }}><h3 style={{ marginBottom: "0.9rem" }}>Sums that do not add up</h3><ul className="list">{run.sums.map((x) => <li key={x.title} className="stack" style={{ "--gap": "0.35rem" } as React.CSSProperties}><b>{x.title}</b><span className="small">{x.detail}</span><div><button className="btn ghost sm" onClick={() => addAsk(`Line ${a.clauses[x.clauseId].ref}: ${x.detail.split(". ")[0]}. Which figure is right?`)}>Add to my message</button></div></li>)}</ul></div>}
        <div className="card"><h3 style={{ marginBottom: "0.9rem" }}>Missing from your contract</h3>{a.missing.length ? <ul className="list">{a.missing.map((m) => <li key={m.id} className="stack" style={{ "--gap": "0.35rem" } as React.CSSProperties}><b>{m.title}</b><span className="small muted">{m.why}</span><div><button className="btn ghost sm" onClick={() => addAsk(m.ask)}>{asks.includes(m.ask) ? "Remove from my message" : "Add to my message"}</button></div></li>)}</ul> : <p className="muted">None of the items we look for is missing.</p>}</div>
        <div className="card"><h3 style={{ marginBottom: "0.9rem" }}>We could not check</h3><ul className="stack small" style={{ "--gap": "0.55rem" } as React.CSSProperties}>{a.unchecked.map((u) => <li key={u} className="row" style={{ flexWrap: "nowrap", alignItems: "start" }}><CircleHelp size={17} aria-hidden style={{ flex: "none", marginTop: 3 }} />{u}</li>)}</ul></div>
        {sample && <p className="small muted">{sample.planted.length ? `We planted ${sample.planted.length} problems in this sample. Fahm found ${found}.${sample.knownMiss ? " Read every line yourself." : ""}` : "This sample has no planted problems. Fahm should flag only normal lines."}{shared ? " Shared housing rules are applied." : ""}</p>}
      </div>
    </div>
    <div className="row"><button className="btn" onClick={next}>Check that I understood</button></div>
  </>);
}

function AgentLog({ run }: { run: AgentRun }) {
  const [shown, setShown] = useState(run.steps.length), [open, setOpen] = useState(false);
  useEffect(() => { if (shown >= run.steps.length) return; const t = setTimeout(() => setShown(shown + 1), 420); return () => clearTimeout(t); }, [shown, run.steps.length]);
  const warn = run.steps.filter((x) => x.status === "warn").length, ms = run.steps.reduce((a, x) => a + x.ms, 0);
  return (
    <div className="card agent">
      <div className="row between"><div className="row"><Bot size={20} aria-hidden /><b>Fahm ran {run.steps.filter((x) => x.status !== "skip").length} steps in {ms < 1 ? "under 1" : Math.round(ms)} ms</b><span className="small muted">{warn ? `${warn} need your attention` : "Nothing unusual in how it ran"}</span></div>
        <div className="row"><button className="btn ghost sm" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Hide steps" : "Show steps"}</button>{open && <button className="btn ghost sm" onClick={() => setShown(0)}>Replay</button>}</div></div>
      {open && <><ol className="trace" aria-live="polite">{run.steps.slice(0, shown).map((x, i) => <motion.li key={x.tool} className={x.status} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}><i>{i + 1}</i><div><b>{x.tool}</b> <span className="small muted">{x.why}</span><br />{x.result}</div></motion.li>)}</ol>
        <p className="small muted"><b>Fahm will never:</b> {LIMITS.map((l) => l.charAt(0).toLowerCase() + l.slice(1)).join("; ")}. A fixed plan chooses each step from what the last one found. The reading and searching steps use trained models.</p></>}
    </div>);
}

function Quiz({ quiz, replies, setReplies, openRule, next }: { quiz: ReturnType<typeof buildQuiz>; replies: Record<string, { choice: number; sure: number }>; setReplies: (r: Record<string, { choice: number; sure: number }>) => void; openRule: (id: string) => void; next: () => void }) {
  const open = quiz.findIndex((q) => !replies[q.id]);
  const [i, setI] = useState(open < 0 ? 0 : open);
  const [choice, setChoice] = useState<number | null>(null), [sure, setSure] = useState(60);
  const q = quiz[i], r = replies[q.id], all = quiz.every((x) => replies[x.id]);
  const right = quiz.filter((x) => replies[x.id]?.choice === x.answer).length;
  const acc = Math.round((right / quiz.length) * 100), conf = Math.round(quiz.reduce((s, x) => s + (replies[x.id]?.sure ?? 0), 0) / quiz.length);
  return (<>
    <div className="stack"><h2>Did you get it?</h2><p className="lede">{quiz.length} situations based on your contract. Answer first, then see the rule.</p></div>
    <div className="row" aria-label="Questions">{quiz.map((x, n) => { const a = replies[x.id]; return <button key={x.id} className="btn ghost sm" aria-current={n === i ? "step" : undefined} style={n === i ? { borderColor: "var(--ink)" } : undefined} onClick={() => { setI(n); setChoice(null); }}>{n + 1}{a && (a.choice === x.answer ? <Tick size={16} color="var(--normal)" aria-label="right" /> : <X size={16} color="var(--conflict)" aria-label="not right" />)}</button>; })}</div>
    <div className="card lift stack" style={{ "--gap": "1.1rem" } as React.CSSProperties}>
      <h3>{q.scene}</h3>
      <div className="answers">{q.options.map((o, n) => <button key={o} disabled={!!r} className={r ? (n === q.answer ? "right" : n === r.choice ? "wrong" : "") : n === choice ? "picked" : ""} aria-pressed={r ? r.choice === n : choice === n} onClick={() => setChoice(n)}>{o}{r && n === q.answer && <span className="flag normal">Answer</span>}{r && n === r.choice && n !== q.answer && <span className="flag conflict">Your choice</span>}</button>)}</div>
      {!r ? <><label className="field">How sure are you? {sure}%<input type="range" min={0} max={100} step={10} value={sure} onChange={(e) => setSure(+e.target.value)} /></label><div><button className="btn" disabled={choice === null} onClick={() => { setReplies({ ...replies, [q.id]: { choice: choice!, sure } }); setChoice(null); }}>Check my answer</button></div></>
        : <div className="stack" aria-live="polite"><p><b>{r.choice === q.answer ? "That's right." : "Not quite."}</b> {q.because}</p><div className="row">{q.ruleId && r.choice !== q.answer && <button className="btn ghost sm" onClick={() => openRule(q.ruleId!)}>Reread this line</button>}{i < quiz.length - 1 && <button className="btn sm" onClick={() => setI(i + 1)}>Next situation</button>}</div></div>}
    </div>
    {all && <div className="card stack"><h3>You got {right} of {quiz.length}</h3>
      <div className="stack" style={{ "--gap": "0.5rem" } as React.CSSProperties}>{[["How sure you were", conf, "var(--series-b)"], ["How often you were right", acc, "var(--series-a)"]].map(([l, v, c]) => <div key={l as string} className="bar"><span className="lab">{l}</span><div className="one"><span className="fill" style={{ width: `${(v as number) * 0.82}%`, background: c as string }} /><span className="val">{v}%</span></div></div>)}</div>
      <p>{conf - acc > 15 ? "You felt surer than you were right. Reread the lines you missed before you sign." : acc - conf > 15 ? "You know more than you think." : "Your confidence matches your answers."}</p>
      <div><button className="btn" onClick={next}>Continue to promises</button></div></div>}
    {!all && <button className="btn ghost sm" style={{ justifySelf: "start" }} onClick={next}>Skip for now</button>}
  </>);
}

function Promises({ promises, setPromises, result, asks, setAsks, copy, next }: { promises: string[]; setPromises: (p: string[]) => void; result: Result; asks: string[]; setAsks: (a: string[]) => void; copy: (t: string) => void; next: () => void }) {
  const [draft, setDraft] = useState("");
  const add = (t: string) => { const v = t.trim(); if (v && !promises.includes(v)) setPromises([...promises, v]); setDraft(""); };
  const msg = buildMessage(promises, asks);
  return (<>
    <div className="stack"><h2>What were you promised?</h2><p className="lede">The Rental Disputes Centre warns that spoken promises often cannot be proved. Add each one and get it in writing.</p></div>
    <div className="desk">
      <div className="stack">
        <form className="row" onSubmit={(e) => { e.preventDefault(); add(draft); }} style={{ flexWrap: "nowrap" }}><label className="sr" htmlFor="promise">A promise</label><input id="promise" type="text" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="For example, the landlord fixes the AC" /><button className="btn" disabled={!draft.trim()}>Add</button></form>
        <div className="row">{PROMISE_IDEAS.filter((p) => !promises.includes(p)).map((p) => <button key={p} className="btn ghost sm" onClick={() => add(p)}>{p}</button>)}</div>
        {promises.length > 0 && <ul className="list card">{promises.map((p) => { const rel = relatedClauses(p, result.a.clauses); return <li key={p} className="stack" style={{ "--gap": "0.45rem" } as React.CSSProperties}><div className="row between"><b>{p}</b><button className="btn ghost sm" aria-label={`Remove ${p}`} onClick={() => setPromises(promises.filter((x) => x !== p))}><X size={16} aria-hidden /></button></div>{rel.length ? <><span className="small muted">Compare it with {rel.length === 1 ? "this line" : "these lines"}:</span>{rel.map((c) => <span key={c.id} className="quote small">{c.ref}. {c.text}</span>)}</> : <span className="flag costly" style={{ justifySelf: "start" }}>No matching line found</span>}</li>; })}</ul>}
      </div>
      <div className="card lift stack"><h3>Your message</h3>{msg ? <><p className="msg">{msg}</p><div className="row"><button className="btn sm" onClick={() => copy(msg)}><Copy size={16} aria-hidden />Copy message</button>{asks.length > 0 && <button className="btn ghost sm" onClick={() => setAsks([])}>Clear questions</button>}</div></> : <p className="muted">Add a promise here, or choose “Add to my message” on any contract line.</p>}<p className="small muted">You send it yourself. Edit it so it sounds like you.</p></div>
    </div>
    <div className="row"><button className="btn" onClick={next}>See my summary</button></div>
  </>);
}

function Ready({ result, sit, asks, promises, quiz, replies, copy }: { result: Result; sit: Situation; asks: string[]; promises: string[]; quiz: ReturnType<typeof buildQuiz>; replies: Record<string, { choice: number; sure: number }>; copy: (t: string) => void }) {
  const [ok, setOk] = useState<string[]>([]);
  const l = checkLetting(sit), risky = result.a.findings.filter((f) => f.flag !== "normal"), right = quiz.filter((q) => replies[q.id]?.choice === q.answer).length, tried = quiz.filter((q) => replies[q.id]).length;
  return (<>
    <div className="stack"><h2>Before you sign</h2><p className="lede">This is what is still open. Fahm cannot tell you the contract is safe.</p></div>
    <div className="grid2">
      <div className={"result " + l.tone}><h3>{l.headline}</h3><p>{l.detail}</p></div>
      <div className="card stack"><h3>Your understanding</h3><p>{tried ? `You answered ${tried} of ${quiz.length} situations and got ${right} right.` : "You have not tried the situations yet."}</p><p className="muted">{asks.length} {asks.length === 1 ? "question" : "questions"} and {promises.length} {promises.length === 1 ? "promise" : "promises"} in your message.</p></div>
    </div>
    {result.run.sums.length > 0 && <div className="card stack"><h3>Sums to settle</h3><ul className="list">{result.run.sums.map((x) => <li key={x.title}><b>{x.title}.</b> {x.detail}</li>)}</ul></div>}
    <div className="card stack"><h3>Lines to settle first</h3>{risky.length ? <ul className="list">{risky.map((f) => <li key={f.clauseId + f.ruleId} className="row between"><span>{result.a.clauses[f.clauseId].ref}. {RULE[f.ruleId].title}</span><FlagTag flag={f.flag} /></li>)}</ul> : <p className="muted">No risky lines were found. Some could still be there.</p>}</div>
    <div className="card stack"><h3>Official checks to do yourself</h3><ul className="list">{OFFICIAL_CHECKS.map((c) => <li key={c.id}><label className="row" style={{ flexWrap: "nowrap", alignItems: "start", cursor: "pointer" }}><input type="checkbox" checked={ok.includes(c.id)} onChange={() => setOk(ok.includes(c.id) ? ok.filter((x) => x !== c.id) : [...ok, c.id])} style={{ marginTop: 6, width: 18, height: 18, accentColor: "var(--accent)" }} /><span><b>{c.title}</b> <span className="muted">{c.why}</span> <a href={c.url} target="_blank" rel="noreferrer">Open</a></span></label></li>)}</ul></div>
    <div className="row noprint">{(asks.length > 0 || promises.length > 0) && <button className="btn" onClick={() => copy(buildMessage(promises, asks))}><Copy size={17} aria-hidden />Copy my message</button>}<button className="btn ghost" onClick={() => window.print()}><Printer size={17} aria-hidden />Print or save as PDF</button></div>
  </>);
}

function Chat({ a, s, ai, text }: { a: Analysis; s: Situation; ai: boolean; text: string }) {
  const [open, setOpen] = useState(false), [q, setQ] = useState(""), [busy, setBusy] = useState(false);
  const [log, setLog] = useState<{ me?: string; bot?: Answer }[]>([]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [log]);
  async function send(t: string) {
    const v = t.trim(); if (!v || busy) return;
    setQ("");
    const base = [...log, { me: v }];
    if (!ai) { setLog([...base, { bot: answer(v, a, s) }]); return; }
    setBusy(true); setLog([...base, { bot: { text: "Claude is choosing what to check…" } }]);
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ question: v, text, situation: s }) });
      const d = (await r.json()) as Answer;
      if (!r.ok || !d.text) throw new Error();
      setLog([...base, { bot: d }]);
    } catch { setLog([...base, { bot: answer(v, a, s) }]); }
    setBusy(false);
  }
  return (<>
    <button className="btn chatbtn noprint" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={18} aria-hidden /> : <MessageCircle size={18} aria-hidden />}<span className="cb">{open ? "Close" : "Ask about this contract"}</span></button>
    {open && <motion.section className="chat noprint" aria-label="Ask about this contract" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
      <div style={{ padding: "1rem 1rem 0.6rem" }}><h3>Ask about this contract</h3><p className="small muted">{ai ? "Claude chooses which tools to use, then answers from what they return. Every source is checked." : "Fahm searches its law library and your contract, then answers only from what it finds."}</p></div>
      <div className="log" aria-live="polite">
        {!log.length && <div className="row">{SUGGESTED.map((x) => <button key={x} className="btn ghost sm" onClick={() => send(x)}>{x}</button>)}</div>}
        {log.map((m, i) => m.me ? <div key={i} className="me">{m.me}</div> : <div key={i} className="bot"><span>{m.bot!.text}</span>{m.bot!.unsupported && <span className="flag assume" style={{ whiteSpace: "normal" }}>No source could be checked for this answer. Treat it with care.</span>}{m.bot!.steps && m.bot!.steps.length > 0 && <details className="small"><summary>What Claude did</summary><ol style={{ listStyle: "decimal", paddingInlineStart: "1.2rem", marginTop: 6 }}>{m.bot!.steps.map((x, k) => <li key={k}>{x}</li>)}</ol></details>}{m.bot!.quote && <span className="quote small">{m.bot!.quote}</span>}{m.bot!.sources && <span className="small">Sources found: {m.bot!.sources.map((x, k) => <span key={x.title}>{k > 0 && "; "}<a href={x.url} target="_blank" rel="noreferrer">{x.title}</a>{!x.official && " (not official)"}</span>)}</span>}</div>)}
        {log.length > 0 && !busy && log[log.length - 1].bot && !log[log.length - 1].bot!.sources && <div className="stack small" style={{ "--gap": "0.4rem" } as React.CSSProperties}><span className="muted">Fahm answers best on rent, deposits, repairs, leaving early, eviction, Ejari and shared rooms. Try:</span><div className="row">{SUGGESTED.filter((x) => !log.some((m) => m.me === x)).slice(0, 3).map((x) => <button key={x} className="btn ghost sm" onClick={() => send(x)}>{x}</button>)}</div></div>}
        <div ref={end} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(q); }} className="row" style={{ padding: "0.8rem", flexWrap: "nowrap", borderTop: "1px solid var(--line)" }}><label className="sr" htmlFor="ask">Your question</label><input id="ask" type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="What if I lose my job?" autoComplete="off" /><button className="btn sm" disabled={!q.trim() || busy}>Ask</button></form>
    </motion.section>}
  </>);
}
