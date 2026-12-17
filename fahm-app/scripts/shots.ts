/** Takes screenshots of every page with the installed Chrome. Usage: node scripts/shots.ts <outDir> [baseUrl] */
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const out = process.argv[2], base = process.argv[3] ?? "http://localhost:3210", hash = base.startsWith("file:");
mkdirSync(out, { recursive: true });
const url = (p: string) => (hash ? `${base}#${p}` : base + p);
const b = await chromium.launch({ channel: "chrome", args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const errors: string[] = [];
async function tour(name: string, w: number, h: number) {
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 500 ? 2 : 1.5, isMobile: w < 500, hasTouch: w < 500 });
  const p = await c.newPage();
  p.on("console", (m) => m.type() === "error" && errors.push(`${name}: ${m.text().slice(0, 200)}`));
  p.on("pageerror", (e) => errors.push(`${name}: ${e.message}`));
  const snap = async (n: string, full = false) => { await p.screenshot({ path: `${out}/${name}-${n}.png`, fullPage: full }); const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (over > 1) errors.push(`${name}/${n}: page is ${over}px too wide`); };
  const full = async (n: string) => { const H = await p.evaluate(() => document.body.scrollHeight); for (let y = 0; y < H; y += h * 0.7) { await p.mouse.wheel(0, h * 0.7); await p.waitForTimeout(260); } await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(700); await snap(n, true); };
  await p.goto(url("/")); await p.waitForTimeout(3500); await snap("home"); await full("home-full");
  await p.goto(url("/check")); await p.waitForTimeout(900);
  await p.getByRole("button", { name: "A room" }).click(); await p.getByRole("button", { name: "Another tenant" }).click(); await p.waitForTimeout(300); await snap("check-1", true);
  await p.getByRole("button", { name: "Continue to your contract" }).click(); await p.waitForTimeout(400);
  await p.getByRole("button", { name: /Studio flat/ }).click(); await snap("check-2", true);
  await p.getByRole("button", { name: "Check this contract" }).click(); await p.waitForTimeout(700); await snap("check-3"); await snap("check-3-full", true);
  await p.getByRole("button", { name: "Show steps" }).click(); await p.waitForTimeout(5200); await snap("check-3-agent");
  await p.getByRole("button", { name: "Hide steps" }).click(); await p.getByRole("button", { name: "3D view" }).click(); await p.waitForTimeout(2200); await snap("check-3-3d"); await p.getByRole("button", { name: "Contract", exact: true }).click();
  await p.getByRole("button", { name: "Add to my message" }).first().click();
  await p.getByRole("button", { name: "العربية" }).click(); await p.waitForTimeout(300); await snap("check-3-ar");
  await p.getByRole("button", { name: "Check that I understood" }).click(); await p.waitForTimeout(500);
  for (let i = 0; i < 5; i++) { await p.locator(".answers button").nth(i % 2).click(); await p.getByRole("button", { name: "Check my answer" }).click(); await p.waitForTimeout(200); if (i === 0) await snap("check-4"); const n = p.getByRole("button", { name: "Next situation" }); if (await n.count()) await n.click(); await p.waitForTimeout(200); }
  await snap("check-4-done", true);
  await p.getByRole("button", { name: "Continue to promises" }).click(); await p.waitForTimeout(400);
  await p.getByRole("button", { name: "The landlord fixes the AC" }).click(); await p.getByRole("button", { name: "The internet is included" }).click(); await p.waitForTimeout(200); await snap("check-5", true);
  await p.getByRole("button", { name: "See my summary" }).click(); await p.waitForTimeout(400); await snap("check-6", true);
  await p.getByRole("button", { name: "Ask about this contract" }).click(); await p.getByRole("button", { name: "What if I lose my job?" }).click(); await p.waitForTimeout(500); await snap("chat");
  await p.goto(url("/process")); await p.waitForTimeout(2500); await full("process-1");
  for (const [i, t] of ["Define", "Envision", "Ideate", "Prototype", "Test", "Govern"].entries()) { await p.getByRole("tab", { name: t }).click(); await p.waitForTimeout(t === "Ideate" ? 2600 : 800); await snap(`process-${i + 2}`, true); }
  await p.goto(url("/evidence")); await p.waitForTimeout(2500); await full("evidence");
  await p.goto(url("/pilot")); await p.waitForTimeout(600);
  for (const [a, b] of [[2, 4], [3, 5], [4, 3]]) { await p.getByLabel("Problems found (0–6)").nth(0).fill(String(a)); await p.getByLabel("Problems found (0–6)").nth(1).fill(String(b)); await p.getByRole("button", { name: "Save tester" }).click(); await p.waitForTimeout(250); }
  await p.waitForTimeout(2200); await snap("pilot", true);
  await c.close();
}
await tour("desk", 1440, 900);
await tour("phone", 390, 844);
await b.close();
console.log(errors.length ? [...new Set(errors)].join("\n") : "No console errors and no page wider than the screen");
