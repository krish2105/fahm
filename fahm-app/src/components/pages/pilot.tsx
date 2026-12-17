"use client";
import { useState } from "react";
import { Download, Trash2 } from "lucide-react";
import { useStored } from "../shell.tsx";
import { Pilot3D } from "../three.tsx";

interface P { id: string; first: "fahm" | "plain"; plainHit: number; plainFalse: number; plainSure: number; plainRight: number; fahmHit: number; fahmFalse: number; fahmSure: number; fahmRight: number }
const blank = { plainHit: 0, plainFalse: 0, plainSure: 50, plainRight: 0, fahmHit: 0, fahmFalse: 0, fahmSure: 50, fahmRight: 0 };
/** People who must do better with the tool to pass a two-sided 5% sign test, ignoring ties */
function needed(n: number) { const c = (k: number) => { let r = 1; for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1); return r; }; for (let k = Math.ceil(n / 2); k <= n; k++) { let t = 0; for (let i = k; i <= n; i++) t += c(i); if ((2 * t) / 2 ** n <= 0.05) return k; } return null; }
const avg = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);

export function Pilot() {
  const [rows, setRows] = useStored<P[]>("fahm-pilot", []);
  const [view, setView] = useState<"3D" | "2D">("3D");
  const [f, setF] = useState(blank), [first, setFirst] = useState<"fahm" | "plain">("plain");
  const net = (p: P, k: "plain" | "fahm") => p[`${k}Hit`] - p[`${k}False`];
  const diff = rows.map((r) => net(r, "fahm") - net(r, "plain"));
  const better = diff.filter((d) => d > 0).length, ties = diff.filter((d) => d === 0).length, need = needed(rows.length - ties);
  const gapOf = (k: "plain" | "fahm") => Math.round(avg(rows.map((r) => r[`${k}Sure`] - (r[`${k}Right`] / 8) * 100)));
  const csv = () => { const keys = ["id", "first", ...Object.keys(blank)]; const t = [keys.join(","), ...rows.map((r) => keys.map((k) => r[k as keyof P]).join(","))].join("\n"); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "text/csv" })); a.download = "fahm-pilot.csv"; a.click(); URL.revokeObjectURL(a.href); };
  const Num = ({ k, label, max }: { k: keyof typeof blank; label: string; max: number }) => <label className="field small">{label}<input type="number" min={0} max={max} value={f[k]} onChange={(e) => setF({ ...f, [k]: Math.max(0, Math.min(max, +e.target.value)) })} /></label>;
  const y = (v: number) => 190 - ((v + 4) / 10) * 170;
  return (
    <div className="wrap section tight stack" style={{ "--gap": "2rem" } as React.CSSProperties}>
      <div className="head" style={{ marginBottom: 0 }}><h1 style={{ fontSize: "clamp(2.3rem, 5vw, 4rem)" }}>Pilot test</h1><p className="lede">Record each tester here. Everyone reviews two matched fictional contracts, one with Fahm and one without. Results stay on this device until you export them.</p></div>
      <div className="split top">
        <form className="card lift stack" style={{ "--gap": "1.1rem" } as React.CSSProperties} onSubmit={(e) => { e.preventDefault(); setRows([...rows, { id: `P${rows.length + 1}`, first, ...f }]); setF(blank); setFirst(first === "fahm" ? "plain" : "fahm"); }}>
          <h3>Add tester P{rows.length + 1}</h3>
          <div className="row"><span className="small">Which came first?</span><div className="seg" role="group" aria-label="Order"><button type="button" aria-pressed={first === "plain"} onClick={() => setFirst("plain")}>Without Fahm</button><button type="button" aria-pressed={first === "fahm"} onClick={() => setFirst("fahm")}>With Fahm</button></div></div>
          {(["plain", "fahm"] as const).map((k) => <fieldset key={k} className="opts" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}><legend>{k === "plain" ? "Without Fahm" : "With Fahm"}</legend>{Num({ k: `${k}Hit`, label: "Problems found (0–6)", max: 6 })}{Num({ k: `${k}False`, label: "Wrong flags (0–4)", max: 4 })}{Num({ k: `${k}Right`, label: "Right answers (0–8)", max: 8 })}{Num({ k: `${k}Sure`, label: "Confidence (0–100)", max: 100 })}</fieldset>)}
          <div><button className="btn">Save tester</button></div>
          <p className="small muted">Use numbers only. Do not enter names.</p>
        </form>
        <div className="stack">
          <div className="card stack">
            <h3>{rows.length ? `${better} of ${rows.length} did better with Fahm` : "No results yet"}</h3>
            {rows.length ? <>
              <div className="row between"><div className="legend"><span><i style={{ background: "var(--series-b)" }} />Without Fahm</span><span><i style={{ background: "var(--series-a)" }} />With Fahm</span></div><div className="seg" role="group" aria-label="View">{(["3D", "2D"] as const).map((v) => <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>)}</div></div>
              {view === "3D" ? <div className="canvas3d" style={{ height: 320 }}><Pilot3D rows={rows.map((r) => ({ id: r.id, plain: net(r, "plain"), fahm: net(r, "fahm") }))} /></div> :
              <svg viewBox="0 0 420 230" role="img" aria-label="Each tester's score without and with Fahm">{[-4, -2, 0, 2, 4, 6].map((v) => <g key={v}><line x1="60" x2="360" y1={y(v)} y2={y(v)} stroke="var(--line)" /><text x="50" y={y(v) + 4} textAnchor="end" fontSize="12" fill="var(--ink-2)">{v}</text></g>)}{rows.map((r, i) => <g key={i}><line x1="110" x2="310" y1={y(net(r, "plain"))} y2={y(net(r, "fahm"))} stroke={diff[i] > 0 ? "var(--series-a)" : diff[i] < 0 ? "var(--series-b)" : "var(--ink-3)"} strokeWidth="2" /><circle cx="110" cy={y(net(r, "plain"))} r="5" fill="var(--ink-2)" stroke="#fff" strokeWidth="2" /><circle cx="310" cy={y(net(r, "fahm"))} r="5" fill="var(--series-a)" stroke="#fff" strokeWidth="2" /></g>)}<text x="110" y="222" textAnchor="middle" fontSize="13" fill="var(--ink)">Without Fahm</text><text x="310" y="222" textAnchor="middle" fontSize="13" fill="var(--ink)">With Fahm</text></svg>}
              <p className="small">Score is problems found minus wrong flags. Average change: <b>{avg(diff) >= 0 ? "+" : ""}{avg(diff).toFixed(1)}</b>. Confidence above accuracy: {gapOf("plain")} points without, {gapOf("fahm")} with.</p>
              <p className="small muted">{need ? `With ${rows.length - ties} untied testers, at least ${need} must improve to pass a simple 5% sign test.` : "Too few testers for a sign test. Report what you saw, not a conclusion."}</p>
              <div className="row"><button className="btn ghost sm" onClick={csv}><Download size={16} aria-hidden />Export CSV</button><button className="btn ghost sm" onClick={() => { if (confirm("Delete all pilot results on this device?")) setRows([]); }}><Trash2 size={16} aria-hidden />Delete all</button></div>
            </> : <p className="muted">Add the first tester to draw the chart. We show no example data, so nobody mistakes it for a result.</p>}
          </div>
          <div className="card stack"><h3>What this pilot can show</h3><table className="data"><thead><tr><th>Testers</th><th>Chance of seeing a large effect</th><th>Must improve</th></tr></thead><tbody>{[[10, "62%"], [12, "71%"], [16, "85%"], [20, "92%"]].map(([n, p]) => <tr key={n}><td>{n}</td><td>{p}</td><td>{needed(n as number)} of {n}</td></tr>)}</tbody></table><p className="src">Our simulation, 20,000 runs per row, large effect = 0.8. Never claim fewer disputes from this test.</p></div>
        </div>
      </div>
    </div>);
}
