import { liveAi } from "../../../lib/claude.ts";
export const dynamic = "force-dynamic";
export function GET() { return Response.json({ ai: liveAi() }); }
