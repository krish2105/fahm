"use client";
import { createContext, useContext, useEffect, useState, Component, type ComponentType, type ReactNode } from "react";
import { MotionConfig } from "motion/react";

export type LinkProps = { href: string; className?: string; children: ReactNode; "aria-current"?: "page" };
interface Shell { Link: ComponentType<LinkProps>; path: string; offline: boolean; images: Record<string, string> }
const Ctx = createContext<Shell>({ Link: (p) => <a {...p} />, path: "/", offline: false, images: {} });
export const useShell = () => useContext(Ctx);

const PAGES = [["/check", "Check a contract"], ["/process", "Design process"], ["/evidence", "Evidence"], ["/pilot", "Pilot test"]] as const;

export function ShellProvider({ value, children }: { value: Shell; children: ReactNode }) {
  const { Link, path } = value;
  return (
    <Ctx.Provider value={value}>
      <MotionConfig reducedMotion="user">
        <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>Skip to content</a>
        <header className="nav">
          <div className="wrap">
            <Link href="/" className="brand">Fahm <span lang="ar">فهم</span></Link>
            <nav aria-label="Main">{PAGES.map(([h, t]) => <Link key={h} href={h} aria-current={path === h ? "page" : undefined}>{t}</Link>)}</nav>
          </div>
        </header>
        <main id="main" tabIndex={-1} style={{ outline: "none" }}>{children}</main>
        <footer className="foot">
          <div className="wrap split top">
            <div className="stack">
              <h3>Information, not legal advice</h3>
              <p>Fahm is a student prototype. It can miss things and it never tells you a contract is safe. For advice on your own case, speak to a licensed lawyer or the Rental Disputes Centre.</p>
            </div>
            <div className="stack small">
              <p>Fahm (فهم) means “understanding” in Arabic. Master of AI in Business, S P Jain School of Global Management, Dubai. Design Thinking final project, SDG 16.</p>
              <p>Anurag Devarakonda, Krishna Mathur, Krishna Patel, Neha Thapa</p>
              <p><a href="https://rdc.gov.ae/en/" target="_blank" rel="noreferrer">Rental Disputes Centre</a> · <a href="https://dubailand.gov.ae/en/" target="_blank" rel="noreferrer">Dubai Land Department</a></p>
            </div>
          </div>
        </footer>
      </MotionConfig>
    </Ctx.Provider>
  );
}

export function useMounted() { const [m, set] = useState(false); useEffect(() => set(true), []); return m; }

export function useReduced() {
  const [r, set] = useState(false);
  useEffect(() => { const q = matchMedia("(prefers-reduced-motion: reduce)"); set(q.matches); const f = () => set(q.matches); q.addEventListener("change", f); return () => q.removeEventListener("change", f); }, []);
  return r;
}

/** Keeps the page usable when WebGL is missing or a scene fails */
export class Safe3D extends Component<{ fallback: ReactNode; children: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  render() { return this.state.bad ? this.props.fallback : this.props.children; }
}

/** Shows a generated picture if the team has added it to public/images, otherwise the built-in fallback */
export function Shot({ name, alt, ratio = "4 / 3", fallback }: { name: string; alt: string; ratio?: string; fallback?: ReactNode }) {
  const src = useShell().images[name];
  if (!src) return fallback ? <>{fallback}</> : null;
  return <div className="shot" style={{ aspectRatio: ratio }}><img src={src} alt={alt} loading="lazy" /></div>;
}

export function useStored<T>(key: string, initial: T) {
  const [v, set] = useState<T>(initial);
  useEffect(() => { try { const s = localStorage.getItem(key); if (s) set(JSON.parse(s)); } catch { /* private mode */ } }, [key]);
  const save = (n: T) => { set(n); try { localStorage.setItem(key, JSON.stringify(n)); } catch { /* private mode */ } };
  return [v, save] as const;
}
