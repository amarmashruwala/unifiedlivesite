import { channels, database, drain } from "../../../lib/delivery.mjs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;
export async function GET(req: Request) {
  if (
    !process.env.CRON_SECRET ||
    req.headers.get("authorization") !== "Bearer " + process.env.CRON_SECRET
  )
    return new Response(null, { status: 403 });
  if (!channels().length) return new Response(null, { status: 503 });
  const result = await drain(database(), process.env, undefined, 1);
  return Response.json(result, { headers: { "Cache-Control": "no-store" } });
}
