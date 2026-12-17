"use client";
import { useState, type ReactNode } from "react";
import { motion } from "motion/react";

export interface Series { key: string; label: string; color: string }
export interface Row { label: string; values: Record<string, number>; note?: string }

/** Horizontal bars with direct labels, hover details and a table view */
export function Bars({ title, rows, series, max = 100, unit = "%", source, children }: { title: string; rows: Row[]; series: Series[]; max?: number; unit?: string; source: ReactNode; children?: ReactNode }) {
  const [table, setTable] = useState(false);
  const [hot, setHot] = useState<string | null>(null);
  return (
    <figure className="chart" style={{ margin: 0 }}>
      <div className="row between"><figcaption><h3>{title}</h3></figcaption>
        <button className="btn ghost sm" onClick={() => setTable(!table)}>{table ? "Show chart" : "Show table"}</button></div>
      {series.length > 1 && !table && <div className="legend">{series.map((s) => <span key={s.key}><i style={{ background: s.color }} />{s.label}</span>)}</div>}
      {table ? (
        <div className="scroll"><table className="data"><thead><tr><th>Group</th>{series.map((s) => <th key={s.key}>{s.label}</th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r.label}><td>{r.label}</td>{series.map((s) => <td key={s.key}>{r.values[s.key]}{unit}</td>)}</tr>)}</tbody></table></div>
      ) : (
        <div>{rows.map((r) => (
          <div className="bar" key={r.label}>
            <div className="lab">{r.label}</div>
            <div className="track">{series.map((s) => {
              const id = r.label + s.key, v = r.values[s.key];
              return (
                <button key={s.key} className="one" onMouseEnter={() => setHot(id)} onMouseLeave={() => setHot(null)} onFocus={() => setHot(id)} onBlur={() => setHot(null)} aria-label={`${r.label}, ${s.label}: ${v}${unit}`}>
                  <motion.span className="fill" style={{ width: `${(v / max) * 82}%`, background: s.color, opacity: hot && hot !== id ? 0.45 : 1 }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }} />
                  <span className="val">{v}{unit}</span>
                </button>);
            })}</div>
          </div>))}
          <p className="src" style={{ minHeight: "1.5em" }} aria-live="polite">{hot ? rows.find((r) => hot.startsWith(r.label))?.note : ""}</p>
        </div>
      )}
      {children}
      <p className="src">{source}</p>
    </figure>
  );
}

/** Change above and below zero */
export function Diverge({ title, rows, source }: { title: string; rows: { label: string; up: number; down: number }[]; source: ReactNode }) {
  const m = 12;
  return (
    <figure className="chart" style={{ margin: 0 }}>
      <figcaption><h3>{title}</h3></figcaption>
      <div className="legend"><span><i style={{ background: "var(--series-a)" }} />Terms in the summary</span><span><i style={{ background: "var(--series-b)" }} />Terms left out</span></div>
      <div className="stack">{rows.map((r) => (
        <div key={r.label} className="stack" style={{ "--gap": "0.4rem" } as React.CSSProperties}>
          <span className="small">{r.label}</span>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2px 1fr", alignItems: "center", height: 34 }} role="img" aria-label={`Terms in the summary up ${r.up} percent, terms left out down ${r.down} percent`}>
            <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 8 }}><span className="val" style={{ fontWeight: 600 }}>−{r.down}%</span><span style={{ width: `${(r.down / m) * 80}%`, height: 22, background: "var(--series-b)", borderRadius: "4px 0 0 4px" }} /></div>
            <div style={{ background: "var(--ink-3)", height: 34 }} />
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: `${(r.up / m) * 80}%`, height: 22, background: "var(--series-a)", borderRadius: "0 4px 4px 0" }} /><span style={{ fontWeight: 600 }}>+{r.up}%</span></div>
          </div>
        </div>))}</div>
      <p className="src">{source}</p>
    </figure>
  );
}
