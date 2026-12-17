"use client";
import { lazy, Suspense, type ComponentProps, type ReactNode } from "react";
import { Safe3D, useMounted } from "./shell.tsx";

const load = () => import("./scenes.tsx");
const Contract = lazy(() => load().then((m) => ({ default: m.ContractScene })));
const Stair = lazy(() => load().then((m) => ({ default: m.StairScene })));
const B3 = lazy(() => load().then((m) => ({ default: m.Bars3D })));
const Tower = lazy(() => load().then((m) => ({ default: m.TowerScene })));
const Journey = lazy(() => load().then((m) => ({ default: m.JourneyScene })));
const Idea = lazy(() => load().then((m) => ({ default: m.IdeaScene })));
const PilotS = lazy(() => load().then((m) => ({ default: m.PilotScene })));
const MapS = lazy(() => load().then((m) => ({ default: m.MapScene })));

function webgl() { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } }
function Stage({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  const m = useMounted();
  if (!m) return null;
  if (!webgl()) return <>{fallback}</>;
  return <Safe3D fallback={fallback}><Suspense fallback={null}>{children}</Suspense></Safe3D>;
}
export const Contract3D = (p: ComponentProps<typeof Contract>) => <Stage><Contract {...p} /></Stage>;
export const Stair3D = (p: ComponentProps<typeof Stair>) => <Stage fallback={<p style={{ padding: 24 }}>3D view is not available here. Use the table below.</p>}><Stair {...p} /></Stage>;
export const Bars3DView = (p: ComponentProps<typeof B3>) => <Stage fallback={<p style={{ padding: 24 }}>3D view is not available here. Switch to the 2D chart.</p>}><B3 {...p} /></Stage>;
export const Map3D = (p: ComponentProps<typeof MapS>) => <Stage fallback={<p style={{ padding: 24 }}>3D view is not available here. Use the list view.</p>}><MapS {...p} /></Stage>;
const no = (t: string) => <p style={{ padding: 24 }}>3D view is not available here. {t}</p>;
export const Tower3D = (p: ComponentProps<typeof Tower>) => <Stage fallback={no("Use the contract view.")}><Tower {...p} /></Stage>;
export const Journey3D = (p: ComponentProps<typeof Journey>) => <Stage><Journey {...p} /></Stage>;
export const Idea3D = (p: ComponentProps<typeof Idea>) => <Stage fallback={no("Use the table.")}><Idea {...p} /></Stage>;
export const Pilot3D = (p: ComponentProps<typeof PilotS>) => <Stage fallback={no("Use the 2D chart.")}><PilotS {...p} /></Stage>;
