"use client";
import { useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree, type CanvasProps, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls, RoundedBox, Line } from "@react-three/drei";
import * as THREE from "three";

const C = { paper: "#ffffff", ink: "#0e2233", line: "#c4d0d9", accent: "#00689d", mark: "#ffdf3f", conflict: "#c8434a", costly: "#dc9a3c", normal: "#4da57a", blue2: "#8fc1db", sand: "#dfe7ec", orange: "#d9731f" };

type Els = RefObject<Record<string, HTMLDivElement | null>>;
const v3 = new THREE.Vector3();
/** Marks a point in the scene and keeps the matching HTML label over it */
function Anchor({ id, els, position }: { id: string; els: Els; position: [number, number, number] }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ camera, size }) => {
    const el = els.current[id]; if (!el || !g.current) return;
    g.current.getWorldPosition(v3).project(camera);
    el.style.transform = `translate(${((v3.x + 1) / 2) * size.width}px, ${((1 - v3.y) / 2) * size.height}px) translate(-50%, -50%)`;
    el.style.visibility = "visible";
  });
  return <group ref={g} position={position} />;
}
/** A canvas with ordinary HTML labels on top, so labels stay sharp, readable and keyboard friendly */
function Labelled({ labels, els, label, children, ...canvas }: { labels: { id: string; node: ReactNode }[]; els: Els; label: string; children: ReactNode } & Omit<CanvasProps, "children">) {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <Canvas flat shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }} {...canvas} aria-label={label}>{children}</Canvas>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>{labels.map((l) => <div key={l.id} ref={(e) => { els.current[l.id] = e; }} style={{ position: "absolute", left: 0, top: 0, visibility: "hidden", willChange: "transform" }}>{l.node}</div>)}</div>
    </div>);
}

/** Widens the view on narrow screens so a scene of the given half-width always fits */
function Fit({ half, base }: { half: number; base: number }) {
  const { camera, size } = useThree();
  const cam = camera as THREE.PerspectiveCamera, d = cam.position.length();
  const need = (2 * Math.atan(half / (size.width / size.height) / d) * 180) / Math.PI, fov = Math.max(base, Math.min(80, need));
  if (Math.abs(cam.fov - fov) > 0.1) { cam.fov = fov; cam.updateProjectionMatrix(); }
  return null;
}

function Light() {
  return (<>
    <ambientLight intensity={1.15} />
    <directionalLight position={[3, 7, 9]} intensity={1.7} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-radius={6}><orthographicCamera attach="shadow-camera" args={[-6, 6, 6, -6, 0.1, 30]} /></directionalLight>
    <Environment resolution={128}><Lightformer intensity={1.2} position={[0, 5, 4]} scale={[10, 6, 1]} /><Lightformer intensity={0.8} position={[-6, 2, 2]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} /></Environment>
  </>);
}

const ROWS = [1, 0.92, 0.97, 0.6, 0, 0.95, 1, 0.55, 0, 0.98, 0.9, 1, 0.4];
const BLOCKS = [
  { y: 0.95, flag: "conflict", title: "“The deposit is non-refundable”", say: "Conflicts with Article 20" },
  { y: 0.12, flag: "costly", title: "“Tenant pays all repairs”", say: "Legal, but it can cost you" },
  { y: -0.7, flag: "normal", title: "“Four post-dated cheques”", say: "Normal in Dubai" },
] as const;

function Sheet({ still, hot, setHot, els }: { still: boolean; hot: number; setHot: (i: number) => void; els: Els }) {
  const g = useRef<THREE.Group>(null), pen = useRef<THREE.Group>(null), sweep = useRef<THREE.Mesh>(null);
  const blocks = useRef<(THREE.Group | null)[]>([]);
  useFrame(({ clock, pointer }, dt) => {
    const t = clock.elapsedTime, k = Math.min(1, dt * 3);
    if (g.current && !still) {
      g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, -0.42 + pointer.x * 0.16, k);
      g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -0.3 - pointer.y * 0.1, k);
    }
    blocks.current.forEach((b, i) => { if (b) b.position.z = THREE.MathUtils.lerp(b.position.z, (hot === i ? 0.95 : 0.42) + (still ? 0 : Math.sin(t * 0.9 + i * 1.7) * 0.035), k); });
    // the highlighter sweeps across the headline row, rests, then starts again
    const p = still ? 1 : Math.min(1, (t % 6) / 1.8), e = 1 - Math.pow(1 - p, 3);
    if (sweep.current) { sweep.current.scale.x = Math.max(0.001, e); sweep.current.position.x = -1.2 + e * 1.2; }
    if (pen.current) pen.current.position.x = -1.2 + e * 2.4;
  });
  return (
    <group ref={g} rotation={[-0.3, -0.42, 0.06]} position={[0.1, -0.12, 0]} scale={0.93}>
      <RoundedBox args={[3.3, 4.5, 0.03]} radius={0.015} position={[0.22, -0.16, -0.3]} rotation={[0, 0, -0.05]} receiveShadow castShadow><meshStandardMaterial color="#e6edf2" roughness={0.9} /></RoundedBox>
      <RoundedBox args={[3.3, 4.5, 0.03]} radius={0.015} position={[0.1, -0.07, -0.15]} rotation={[0, 0, -0.02]} receiveShadow castShadow><meshStandardMaterial color="#f1f5f8" roughness={0.9} /></RoundedBox>
      <RoundedBox args={[3.3, 4.5, 0.04]} radius={0.018} receiveShadow castShadow><meshStandardMaterial color={C.paper} roughness={0.85} /></RoundedBox>
      <mesh ref={sweep} position={[0, 1.83, 0.03]}><boxGeometry args={[2.4, 0.26, 0.004]} /><meshStandardMaterial color={C.mark} transparent opacity={0.85} /></mesh>
      <mesh position={[-0.35, 1.83, 0.036]}><boxGeometry args={[1.7, 0.1, 0.006]} /><meshStandardMaterial color={C.ink} /></mesh>
      {ROWS.map((w, i) => w > 0 && <mesh key={i} position={[-1.35 + (w * 2.7) / 2, 1.42 - i * 0.24, 0.028]}><boxGeometry args={[w * 2.7, 0.055, 0.006]} /><meshStandardMaterial color={C.line} /></mesh>)}
      <mesh position={[0.75, -1.85, 0.03]}><boxGeometry args={[1.1, 0.012, 0.006]} /><meshStandardMaterial color={C.ink} /></mesh>
      {BLOCKS.map((b, i) => (
        <group key={b.title} ref={(el) => { blocks.current[i] = el; }} position={[0, b.y, 0.42]}>
          <RoundedBox args={[2.95, 0.46, 0.09]} radius={0.04} castShadow
            onPointerOver={(e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setHot(i); }} onClick={() => setHot(i)}>
            <meshPhysicalMaterial color={C[b.flag]} roughness={0.35} clearcoat={0.5} clearcoatRoughness={0.4} />
          </RoundedBox>
          {[0.9, 0.62].map((w, j) => <mesh key={j} position={[-1.3 + (w * 2.5) / 2, 0.08 - j * 0.16, 0.05]}><boxGeometry args={[w * 2.5, 0.05, 0.01]} /><meshStandardMaterial color="#ffffff" /></mesh>)}
          <Anchor id={b.title} els={els} position={[0.55, -0.42, 0.2]} />
        </group>))}
      <group ref={pen} position={[1.2, 1.83, 0.1]} rotation={[0.95, 0.15, -0.5]}>
        <mesh position={[0, 0.07, 0]} castShadow><cylinderGeometry args={[0.075, 0.045, 0.16, 24]} /><meshStandardMaterial color="#f3c600" /></mesh>
        <mesh position={[0, 0.27, 0]} castShadow><cylinderGeometry args={[0.14, 0.08, 0.24, 32]} /><meshStandardMaterial color={C.ink} roughness={0.4} /></mesh>
        <mesh position={[0, 0.95, 0]} castShadow><cylinderGeometry args={[0.16, 0.15, 1.15, 32]} /><meshPhysicalMaterial color={C.mark} emissive="#d6b400" emissiveIntensity={0.45} roughness={0.25} clearcoat={0.8} /></mesh>
        <mesh position={[0, 1.57, 0]} castShadow><cylinderGeometry args={[0.145, 0.16, 0.1, 32]} /><meshStandardMaterial color={C.ink} roughness={0.4} /></mesh>
      </group>
    </group>
  );
}

export function ContractScene({ still }: { still: boolean }) {
  const els: Els = useRef({});
  const [hot, setHot] = useState(0);
  return (
    <Labelled els={els} label="A contract page with three clauses lifted off it: one conflicts with the law, one is costly, one is normal" camera={{ position: [0, 0.2, 7.8], fov: 40 }}
      labels={BLOCKS.map((b, i) => ({ id: b.title, node: <div className="scene-label" style={{ opacity: hot === i ? 1 : 0, transition: "opacity 200ms" }}><b>{b.title}</b>{b.say}</div> }))}>
      <Light /><Sheet still={still} hot={hot} setHot={setHot} els={els} />
      <ContactShadows position={[0, -2.75, 0]} opacity={0.28} blur={2.6} scale={11} far={5} color={C.ink} />
    </Labelled>
  );
}

/** Five legal steps as a staircase. Height equals the maximum increase. */
export function StairScene({ active, labels, onPick }: { active: number; labels: { cap: number; label: string }[]; onPick: (i: number) => void }) {
  const els: Els = useRef({});
  return (
    <Labelled els={els} label="Staircase of the five legal rent caps" camera={{ position: [3.4, 3.1, 7], fov: 35 }}
      labels={labels.map((l, i) => ({ id: "s" + i, node: <button className={"tag3d" + (i === active ? " on" : "")} onClick={() => onPick(i)} aria-label={`${l.label}: maximum increase ${l.cap}%`}>{l.cap}%</button> }))}>
      <Light /><Fit half={3.9} base={35} />
      <group position={[-2.35, -1.15, 0]}>
        {labels.map((l, i) => {
          const h = 0.14 + l.cap * 0.115, on = i === active;
          return (
            <group key={l.cap} position={[i * 1.18, 0, 0]}>
              <RoundedBox args={[1.12, h, 1.7]} radius={0.05} position={[0, h / 2, 0]} castShadow receiveShadow onClick={() => onPick(i)}><meshPhysicalMaterial color={on ? C.accent : C.sand} roughness={0.4} clearcoat={0.3} /></RoundedBox>
              <Anchor id={"s" + i} els={els} position={[0, h + (on ? 0.98 : 0.28), 0]} />
              {on && <group position={[0, h, 0]}>
                <mesh position={[0, 0.2, 0]} castShadow><boxGeometry args={[0.44, 0.4, 0.44]} /><meshStandardMaterial color="#ffffff" /></mesh>
                <mesh position={[0, 0.53, 0]} rotation-y={Math.PI / 4} castShadow><coneGeometry args={[0.42, 0.28, 4]} /><meshStandardMaterial color={C.mark} /></mesh>
              </group>}
            </group>);
        })}
      </group>
      <ContactShadows position={[0, -1.16, 0]} opacity={0.3} blur={2.2} scale={12} far={4} color={C.ink} />
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={0.7} maxPolarAngle={1.35} minAzimuthAngle={-0.5} maxAzimuthAngle={1.1} />
    </Labelled>
  );
}

/** Bars in depth: clause type across, with and without legal information in depth. Every bar carries its value. */
export function Bars3D({ groups, series }: { groups: string[]; series: { label: string; color: string; values: number[] }[] }) {
  const els: Els = useRef({});
  const [hot, setHot] = useState<string | null>(null);
  const tags = groups.flatMap((g, x) => [...series.map((s, z) => ({ id: g + z, node: <div className={"tag3d" + (hot === g + z ? " on" : "")}>{s.values[x]}%</div> })), { id: g, node: <div style={{ width: 130, textAlign: "center", fontSize: 14, lineHeight: 1.25, fontWeight: 600 }}>{g}</div> }]);
  return (
    <Labelled els={els} labels={tags} label="3D bar chart, also available in 2D and as a table" camera={{ position: [1.8, 2.9, 7.4], fov: 33 }}>
      <Light /><Fit half={4.2} base={33} />
      <group position={[-2.3, -1.2, 0]}>
        {groups.map((g, x) => <group key={g} position={[x * 2.3, 0, 0]}>
          {series.map((s, z) => {
            const h = Math.max(0.05, s.values[x] * 0.115), id = g + z;
            return (
              <group key={s.label} position={[-0.45 + z * 0.92, 0, 0]}>
                <RoundedBox args={[0.82, h, 0.82]} radius={Math.min(0.05, h / 3)} position={[0, h / 2, 0]} castShadow receiveShadow onPointerOver={(e) => { e.stopPropagation(); setHot(id); }} onPointerOut={() => setHot(null)}><meshPhysicalMaterial color={s.color} roughness={0.38} clearcoat={0.3} transparent opacity={hot && hot !== id ? 0.55 : 1} /></RoundedBox>
                <Anchor id={id} els={els} position={[0, h + 0.24, 0]} />
              </group>);
          })}
          <Anchor id={g} els={els} position={[0, -0.25, 0.75]} />
        </group>)}
      </group>
      <ContactShadows position={[0, -1.21, 0]} opacity={0.28} blur={2.2} scale={12} far={4} color={C.ink} />
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={0.6} maxPolarAngle={1.4} minAzimuthAngle={-0.7} maxAzimuthAngle={0.9} />
    </Labelled>
  );
}

export interface MapNode { id: string; name: string; short?: string; ring: 0 | 1 | 2 | 3 }
export interface MapLink { a: string; b: string; type: "info" | "conflict" | "rule" }
const RING = [0, 1.7, 2.75, 3.7], HEIGHT = [0.5, 0.2, -0.1, -0.4];
const LINK = { info: C.accent, conflict: C.conflict, rule: "#7f93a3" };

export function MapScene({ nodes, links, active, onPick, still }: { nodes: MapNode[]; links: MapLink[]; active: string; onPick: (id: string) => void; still: boolean }) {
  const pos = useMemo(() => {
    const out: Record<string, THREE.Vector3> = {};
    ([0, 1, 2, 3] as const).forEach((r) => { const ring = nodes.filter((n) => n.ring === r); ring.forEach((n, i) => { const a = (i / ring.length) * Math.PI * 2 + r * 0.55; out[n.id] = new THREE.Vector3(Math.cos(a) * RING[r], HEIGHT[r], Math.sin(a) * RING[r]); }); });
    return out;
  }, [nodes]);
  const els: Els = useRef({});
  return (
    <Labelled els={els} label="Stakeholder map in three rings around the renter, also available as a list" camera={{ position: [0, 6.2, 8.2], fov: 40 }}
      labels={nodes.map((n) => ({ id: n.id, node: <button className={"tag3d" + (n.id === active ? " on" : "")} onClick={() => onPick(n.id)}>{n.short ?? n.name}</button> }))}>
      <Light /><Fit half={4.6} base={40} />
      {RING.slice(1).map((r, i) => <mesh key={r} rotation-x={-Math.PI / 2} position-y={HEIGHT[i + 1] - 0.16}><torusGeometry args={[r, 0.012, 8, 96]} /><meshStandardMaterial color="#b6c6d1" /></mesh>)}
      {links.map((l) => { const on = l.a === active || l.b === active; return <Line key={l.a + l.b} points={[pos[l.a], pos[l.b]]} color={LINK[l.type]} lineWidth={on ? 3 : 1.2} transparent opacity={on ? 1 : 0.35} dashed={l.type === "conflict"} dashSize={0.14} gapSize={0.09} />; })}
      {nodes.map((n) => { const on = n.id === active; return (
        <group key={n.id} position={pos[n.id]}>
          <mesh castShadow onClick={() => onPick(n.id)} scale={on ? 1.25 : 1}>{n.ring === 0 ? <icosahedronGeometry args={[0.36, 3]} /> : n.ring === 3 ? <boxGeometry args={[0.34, 0.34, 0.34]} /> : <sphereGeometry args={[0.2, 32, 32]} />}<meshPhysicalMaterial color={on ? C.mark : n.ring === 0 ? C.accent : n.ring === 3 ? "#5d7f95" : C.blue2} roughness={0.3} clearcoat={0.6} /></mesh>
          <Anchor id={n.id} els={els} position={[0, n.ring === 0 ? 0.66 : 0.44, 0]} />
        </group>); })}
      <ContactShadows position={[0, -0.75, 0]} opacity={0.22} blur={2.6} scale={13} far={4} color={C.ink} />
      <OrbitControls target={[0, -0.2, 0.3]} enablePan={false} enableZoom={false} autoRotate={!still} autoRotateSpeed={0.35} minPolarAngle={0.35} maxPolarAngle={1.25} />
    </Labelled>
  );
}

/* ---------- Contract as a tower of terms: risky terms stand out from the stack ---------- */
export interface TowerItem { key: string; ref: string; flag: "conflict" | "costly" | "normal" | "none"; title: string }
const OUT = { conflict: 0.62, costly: 0.42, normal: 0.14, none: 0 };
export function TowerScene({ items, active, onPick }: { items: TowerItem[]; active: string | null; onPick: (key: string) => void }) {
  const els: Els = useRef({});
  const step = Math.min(0.36, 5.2 / Math.max(items.length, 1)), top = ((items.length - 1) * step) / 2;
  return (
    <Labelled els={els} label="The contract as a stack of terms. Risky terms stand out. Also shown as text." camera={{ position: [4.6, 1.1, 6.6], fov: 36 }}
      labels={items.filter((i) => i.flag !== "none").map((i) => ({ id: i.key, node: <button className={"tag3d" + (i.key === active ? " on" : "")} onClick={() => onPick(i.key)} aria-label={`Term ${i.ref}: ${i.title}`}>{i.ref}</button> }))}>
      <Light /><Fit half={2.7} base={36} />
      <group position={[-0.3, 0, 0]}>
        {items.map((it, n) => { const on = it.key === active, z = OUT[it.flag] + (on ? 0.22 : 0), y = top - n * step; return (
          <group key={it.key + n} position={[0, y, z / 2]}>
            <RoundedBox args={[2.9, step * 0.84, 0.9 + z]} radius={Math.min(0.04, step * 0.2)} castShadow receiveShadow onClick={it.flag === "none" ? undefined : () => onPick(it.key)}>
              <meshPhysicalMaterial color={on ? C.mark : it.flag === "none" ? "#eef2f5" : C[it.flag]} roughness={0.42} clearcoat={0.25} />
            </RoundedBox>
            {it.flag !== "none" && <Anchor id={it.key} els={els} position={[1.78, 0, 0.45 + z / 2]} />}
          </group>); })}
      </group>
      <ContactShadows position={[0, -top - step, 0]} opacity={0.3} blur={2.4} scale={11} far={4} color={C.ink} />
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={1.0} maxPolarAngle={1.7} minAzimuthAngle={-0.2} maxAzimuthAngle={1.3} />
    </Labelled>
  );
}

/* ---------- The renter's journey as a path of six stations ---------- */
const STATION = [-5, -3, -1, 1, 3, 5].map((x, i) => new THREE.Vector3(x, 0, Math.sin((i / 5) * Math.PI) * -1.6));
function Model({ i, on }: { i: number; on: boolean }) {
  const ink = on ? C.accent : "#8ea3b3";
  if (i === 0) return <group><mesh position={[0, 0.25, 0]} castShadow><boxGeometry args={[0.55, 0.5, 0.55]} /><meshStandardMaterial color="#ffffff" /></mesh><mesh position={[0, 0.66, 0]} rotation-y={Math.PI / 4} castShadow><coneGeometry args={[0.5, 0.34, 4]} /><meshStandardMaterial color={ink} /></mesh></group>;
  if (i === 1) return <group>{[0, 1, 2].map((k) => <mesh key={k} position={[k === 2 ? 0.08 : 0, 0.07 + k * 0.13, 0]} castShadow><cylinderGeometry args={[0.26, 0.26, 0.1, 28]} /><meshStandardMaterial color={k === 2 ? C.mark : ink} /></mesh>)}</group>;
  if (i === 2) return <group rotation={[-0.25, 0.3, 0]}><mesh position={[0, 0.5, 0]} castShadow><boxGeometry args={[0.62, 0.86, 0.04]} /><meshStandardMaterial color="#ffffff" /></mesh><mesh position={[0, 0.7, 0.025]}><boxGeometry args={[0.46, 0.1, 0.01]} /><meshStandardMaterial color={C.mark} /></mesh>{[0.5, 0.36, 0.22].map((y) => <mesh key={y} position={[0, y, 0.025]}><boxGeometry args={[0.46, 0.04, 0.01]} /><meshStandardMaterial color={y === 0.36 ? C.conflict : C.line} /></mesh>)}</group>;
  if (i === 3) return <group><mesh position={[0, 0.03, 0]} castShadow><boxGeometry args={[0.7, 0.04, 0.5]} /><meshStandardMaterial color="#ffffff" /></mesh><mesh position={[0.05, 0.3, 0]} rotation={[0, 0, -0.9]} castShadow><cylinderGeometry args={[0.045, 0.045, 0.7, 16]} /><meshStandardMaterial color={ink} /></mesh></group>;
  if (i === 4) return <group position={[0, 0.3, 0]} rotation={[0, 0, 0.5]}><mesh castShadow><torusGeometry args={[0.17, 0.06, 12, 28]} /><meshStandardMaterial color={ink} /></mesh><mesh position={[0.42, 0, 0]} castShadow><boxGeometry args={[0.52, 0.08, 0.08]} /><meshStandardMaterial color={ink} /></mesh><mesh position={[0.6, -0.1, 0]} castShadow><boxGeometry args={[0.08, 0.16, 0.08]} /><meshStandardMaterial color={ink} /></mesh></group>;
  return <group position={[0, 0.32, 0]} rotation={[0, 0, 0.6]}><mesh castShadow rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.15, 0.15, 0.42, 20]} /><meshStandardMaterial color={ink} /></mesh><mesh position={[0, -0.36, 0]} castShadow><cylinderGeometry args={[0.04, 0.04, 0.62, 12]} /><meshStandardMaterial color="#8a6a45" /></mesh></group>;
}
function Traveller({ active, still }: { active: number; still: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ camera, clock }, dt) => {
    const to = STATION[active], k = still ? 1 : Math.min(1, dt * 4);
    if (g.current) { g.current.position.x += (to.x - g.current.position.x) * k; g.current.position.z += (to.z + 0.85 - g.current.position.z) * k; g.current.position.y = 0.2 + (still ? 0 : Math.abs(Math.sin(clock.elapsedTime * 2.2)) * 0.05); }
    camera.position.x += (to.x * 0.55 - camera.position.x) * k * 0.6; camera.lookAt(camera.position.x * 0.9, 0.35, 0);
  });
  return <group ref={g} position={[STATION[active].x, 0.2, STATION[active].z + 0.85]}><mesh castShadow><sphereGeometry args={[0.2, 28, 28]} /><meshPhysicalMaterial color={C.mark} emissive="#d6b400" emissiveIntensity={0.4} roughness={0.3} clearcoat={0.7} /></mesh><mesh position={[0, -0.14, 0]} castShadow><cylinderGeometry args={[0.1, 0.16, 0.14, 20]} /><meshStandardMaterial color={C.ink} /></mesh></group>;
}
export function JourneyScene({ active, labels, onPick, still }: { active: number; labels: string[]; onPick: (i: number) => void; still: boolean }) {
  const els: Els = useRef({});
  return (
    <Labelled els={els} label="Six moments on the way to a home, with a marker on the current one. Also shown as buttons." camera={{ position: [0, 2.5, 6.3], fov: 34 }}
      labels={labels.map((l, i) => ({ id: "j" + i, node: <button className={"tag3d" + (i === active ? " on" : "")} onClick={() => onPick(i)}>{l}</button> }))}>
      <Light /><Fit half={3.2} base={34} />
      <Line points={STATION.map((p) => new THREE.Vector3(p.x, 0.02, p.z))} color="#9fb2c0" lineWidth={2.5} dashed dashSize={0.22} gapSize={0.14} />
      {STATION.map((p, i) => <group key={i} position={p}>
        <mesh position={[0, -0.06, 0]} receiveShadow castShadow onClick={() => onPick(i)}><cylinderGeometry args={[0.72, 0.8, 0.12, 40]} /><meshPhysicalMaterial color={i === active ? "#ffffff" : "#e3eaef"} roughness={0.5} /></mesh>
        {i === 2 && <mesh position={[0, -0.05, 0]}><cylinderGeometry args={[0.92, 0.92, 0.1, 48]} /><meshStandardMaterial color={C.mark} /></mesh>}
        <Model i={i} on={i === active} />
        <Anchor id={"j" + i} els={els} position={[0, 1.42, 0]} />
      </group>)}
      <Traveller active={active} still={still} />
      <ContactShadows position={[0, -0.13, 0]} opacity={0.26} blur={2.6} scale={18} far={4} color={C.ink} />
    </Labelled>
  );
}

/* ---------- Ideas in space: evidence across, originality up, one lane per SCAMPER letter ---------- */
export interface IdeaPoint { id: string; label: string; evidence: number; original: number; lane: number; keep: "Kept" | "Later" | "Dropped" }
const KEEP = { Kept: C.accent, Later: C.costly, Dropped: "#9aa9b5" };
export function IdeaScene({ ideas, lanes, lane, picked, onPick }: { ideas: IdeaPoint[]; lanes: string[]; lane: number | null; picked: string | null; onPick: (id: string) => void }) {
  const els: Els = useRef({});
  const X = (v: number) => -2.6 + v * 1.75, Z = (l: number) => -2.4 + l * 0.8, Y = (v: number) => 0.25 + v * 0.8;
  const tags = [...ideas.map((i) => ({ id: i.id, node: <button className={"tag3d" + (i.id === picked ? " on" : "")} style={{ opacity: lane === null || lane === i.lane ? 1 : 0.25 }} onClick={() => onPick(i.id)}>{i.label}</button> })), ...lanes.map((l, i) => ({ id: "lane" + i, node: <div className="tag3d" style={{ background: "none", border: 0, fontSize: 15, opacity: lane === null || lane === i ? 1 : 0.3 }}>{l}</div> })), { id: "ax", node: <div className="tag3d" style={{ background: "none", border: 0 }}>More evidence →</div> }, { id: "ay", node: <div className="tag3d" style={{ background: "none", border: 0 }}>↑ More original</div> }];
  return (
    <Labelled els={els} labels={tags} label="Ideas placed by evidence, originality and SCAMPER letter. Also shown as a table." camera={{ position: [6.6, 6.2, 9.6], fov: 34 }}>
      <Light /><Fit half={5.2} base={34} />
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]} receiveShadow><planeGeometry args={[6.6, 6.2]} /><meshStandardMaterial color="#ffffff" /></mesh>
      {lanes.map((_, i) => <group key={i}><mesh position={[0, 0.006, Z(i)]} rotation-x={-Math.PI / 2}><planeGeometry args={[6.4, 0.62]} /><meshStandardMaterial color={lane === i ? C.mark : i % 2 ? "#eef3f6" : "#f7fafb"} /></mesh><Anchor id={"lane" + i} els={els} position={[-3.6, 0.05, Z(i)]} /></group>)}
      <Anchor id="ax" els={els} position={[2.2, 0.05, 3.35]} /><Anchor id="ay" els={els} position={[-3.4, 2.9, -2.9]} />
      {ideas.map((i) => { const on = i.id === picked, dim = lane !== null && lane !== i.lane, h = Y(i.original); return (
        <group key={i.id} position={[X(i.evidence), 0, Z(i.lane)]}>
          <mesh position={[0, h / 2, 0]}><cylinderGeometry args={[0.022, 0.022, h, 8]} /><meshStandardMaterial color="#9fb2c0" transparent opacity={dim ? 0.3 : 1} /></mesh>
          <mesh position={[0, h, 0]} castShadow onClick={() => onPick(i.id)} scale={on ? 1.3 : 1}><sphereGeometry args={[0.17, 28, 28]} /><meshPhysicalMaterial color={on ? C.mark : KEEP[i.keep]} roughness={0.3} clearcoat={0.6} transparent opacity={dim ? 0.25 : 1} /></mesh>
          <Anchor id={i.id} els={els} position={[0, h + 0.4, 0]} />
        </group>); })}
      <ContactShadows position={[0, 0.01, 0]} opacity={0.2} blur={2.2} scale={12} far={4} color={C.ink} />
      <OrbitControls target={[0, 0.9, 0.2]} enablePan={false} enableZoom={false} minPolarAngle={0.5} maxPolarAngle={1.35} minAzimuthAngle={-0.3} maxAzimuthAngle={1.4} />
    </Labelled>
  );
}

/* ---------- Pilot results: one pair of bars per tester, above and below zero ---------- */
export function PilotScene({ rows }: { rows: { id: string; plain: number; fahm: number }[] }) {
  const els: Els = useRef({});
  const gap = Math.min(1.15, 9 / Math.max(rows.length, 1)), x0 = (-(rows.length - 1) * gap) / 2, w = Math.min(0.36, gap * 0.36), U = 0.36;
  const tags = rows.flatMap((r) => [{ id: r.id, node: <div className="tag3d" style={{ background: "none", border: 0 }}>{r.id}</div> }, { id: r.id + "p", node: <div className="tag3d">{r.plain}</div> }, { id: r.id + "f", node: <div className="tag3d on">{r.fahm}</div> }]);
  const bar = (v: number, x: number, color: string, id: string) => { const h = Math.max(0.03, Math.abs(v) * U), y = (v >= 0 ? 1 : -1) * (h / 2); return <group key={id} position={[x, 0, 0]}><RoundedBox args={[w, h, w]} radius={Math.min(0.03, h / 3)} position={[0, y, 0]} castShadow><meshPhysicalMaterial color={color} roughness={0.4} clearcoat={0.3} /></RoundedBox><Anchor id={id} els={els} position={[0, v >= 0 ? h + 0.2 : -h - 0.2, 0]} /></group>; };
  return (
    <Labelled els={els} labels={tags} label="Each tester's score without and with Fahm. Also shown as a 2D chart and a table." camera={{ position: [1.6, 2.2, 8.2], fov: 36 }}>
      <Light /><Fit half={Math.max(2.6, (rows.length * gap) / 2 + 0.8)} base={36} />
      <mesh rotation-x={-Math.PI / 2} receiveShadow><planeGeometry args={[Math.max(4, rows.length * gap + 1.4), 2.2]} /><meshStandardMaterial color="#ffffff" transparent opacity={0.92} side={THREE.DoubleSide} /></mesh>
      {rows.map((r, i) => <group key={r.id} position={[x0 + i * gap, 0, 0]}>{bar(r.plain, -w * 0.6, C.orange, r.id + "p")}{bar(r.fahm, w * 0.6, C.accent, r.id + "f")}<Anchor id={r.id} els={els} position={[0, 0.02, 0.95]} /></group>)}
      <ContactShadows position={[0, -1.5, 0]} opacity={0.22} blur={2.4} scale={14} far={4} color={C.ink} />
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={0.9} maxPolarAngle={1.75} minAzimuthAngle={-0.8} maxAzimuthAngle={0.8} />
    </Labelled>
  );
}
