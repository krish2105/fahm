import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../src/app/globals.css";
import { ShellProvider, type LinkProps } from "../src/components/shell.tsx";
import { Home } from "../src/components/pages/home.tsx";
import { Check } from "../src/components/pages/check.tsx";
import { Process } from "../src/components/pages/process.tsx";
import { Evidence } from "../src/components/pages/evidence.tsx";
import { Pilot } from "../src/components/pages/pilot.tsx";
import images from "virtual:fahm-images";

const PAGES: Record<string, () => React.ReactNode> = { "/": Home, "/check": Check, "/process": Process, "/evidence": Evidence, "/pilot": Pilot };
const Link = ({ href, ...p }: LinkProps) => <a href={"#" + href} {...p} />;
const read = () => { const p = location.hash.slice(1) || "/"; return PAGES[p] ? p : "/"; };
function App() {
  const [path, setPath] = useState(read);
  useEffect(() => { const f = () => { if (location.hash === "#main") return; setPath(read()); window.scrollTo(0, 0); }; addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  const Page = PAGES[path];
  return <ShellProvider value={{ Link, path, offline: true, images }}><Page key={path} /></ShellProvider>;
}
createRoot(document.getElementById("root")!).render(<App />);
