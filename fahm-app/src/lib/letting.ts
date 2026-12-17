import type { Situation } from "./types.ts";

export interface LettingResult { tone: "stop" | "ask" | "clear"; headline: string; detail: string; asks: string[] }

/** Can this space be let to you? Uses only facts the user gives. It never claims to verify a permit. */
export function checkLetting(s: Situation): LettingResult {
  if (s.space === "flat") {
    if (s.lessor === "tenant") return { tone: "ask", headline: "Ask for the owner's written consent", detail: "A tenant needs the landlord's written consent to sublet a home (Law 26 of 2007, Article 24).", asks: ["Could you show me the owner's written consent to sublet?"] };
    if (s.lessor === "unsure") return { tone: "ask", headline: "Find out who is renting this to you", detail: "The person who signs should be the owner, or hold a legal power of attorney.", asks: ["Are you the owner? Could I see the title deed or the power of attorney?"] };
    return { tone: "clear", headline: "Nothing here stops this letting", detail: "Ordinary tenancy rules apply. Still check the title deed and the agent's licence.", asks: ["Could you share the title deed so I can check the owner's name?"] };
  }
  if (s.lessor === "tenant") return { tone: "stop", headline: "A tenant cannot rent out shared housing", detail: "Under Law No. 4 of 2026 only the owner or an authorised company may lease a room or bed space. Lawyers say a lease from another tenant is void, so it may not protect you.", asks: ["Can the owner or a licensed company sign this contract with me directly?"] };
  const asks = ["What is the shared housing permit number, its category and the maximum occupancy?", "Will I get my own registered contract, with a copy for me?"];
  if (s.lessor === "unsure") asks.unshift("Are you the owner, or a licensed shared housing company?");
  if (s.permit === "yes" && s.lessor !== "unsure") return { tone: "clear", headline: "The right questions are answered so far", detail: "You say there is a permit and the owner or company is renting it to you. Keep a copy of the permit. We found no public page for checking it online.", asks: asks.slice(-1) };
  if (s.permit === "no") return { tone: "ask", headline: "No permit yet is a warning sign", detail: "Shared housing needs a Dubai Municipality permit. Existing homes have a grace period to 8 September 2027, so this is a reason to ask questions, not proof that the home is illegal.", asks };
  return { tone: "ask", headline: "Ask for the permit before you pay", detail: "Shared housing needs a Dubai Municipality permit, at least 5 square metres of bedroom per person, and at most four people per full bathroom.", asks };
}
