import Anthropic from "@anthropic-ai/sdk";
import { RULES } from "./rules.ts";

export const MODEL = process.env.FAHM_MODEL || "claude-opus-5-5";
/** Live mode is on with a key, or with FAHM_LIVE_AI=1 after signing in with the Anthropic CLI */
export const liveAi = () => Boolean(process.env.ANTHROPIC_API_KEY || process.env.FAHM_LIVE_AI === "1");
export const client = () => new Anthropic({ maxRetries: 1, timeout: 60_000 });
export const RULE_TEXT = RULES.map((r) => `${r.id} [${r.flag}; applies to ${r.scope}] ${r.title}. ${r.law} Settled: ${r.settled}`).join("\n");

const hits = new Map<string, number[]>();
/** Small in-memory limit so a shared link cannot run up a bill */
export function allowed(req: Request, perMinute = 12) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local", now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  list.push(now); hits.set(ip, list);
  return list.length <= perMinute;
}
