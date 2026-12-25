import { schema } from "../../../data/form";
import {
  channels,
  database,
  queue,
  withinLimit,
} from "../../../lib/delivery.mjs";
export async function GET() {
  return Response.json(
    { enabled: !!channels().length },
    { headers: { "Cache-Control": "no-store" } },
  );
}
export async function POST(req: Request) {
  const reply = (
    status: number,
    message: string,
    errors?: Record<string, string[]>,
  ) => Response.json({ message, errors }, { status });
  const env = process.env;
  if (
    !req.headers.get("content-type")?.startsWith("application/json") ||
    (env.SITE_URL && req.headers.get("origin") !== new URL(env.SITE_URL).origin)
  )
    return reply(403, "Check the site address and try again.");
  const reader = req.body?.getReader();
  let text = "";
  const decoder = new TextDecoder();
  let bytes = 0;
  while (reader) {
    const { value, done } = await reader.read();
    if (done) break;
    bytes += value.length;
    if (bytes > 32000) {
      await reader.cancel();
      return reply(413, "Please shorten your message.");
    }
    text += decoder.decode(value, { stream: true });
  }
  let body;
  try {
    body = JSON.parse(text + decoder.decode());
  } catch {
    return reply(400, "Invalid request.");
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success)
    return reply(
      400,
      "Check the highlighted fields.",
      parsed.error.flatten().fieldErrors,
    );
  const list = channels();
  if (!list.length)
    return reply(
      503,
      "Preview mode. Delivery is disabled and your enquiry has not been sent.",
    );
  try {
    const db = database();
    const ip =
      env.TRUST_PROXY === "yes"
        ? req.headers.get("x-real-ip") || "unknown"
        : "local";
    if (!(await withinLimit(db, ip, env.ENQUIRY_KEY)))
      return reply(429, "Please wait a minute before trying again.");
    const added = await queue(db, parsed.data, list);
    if (!added)
      return reply(
        409,
        "This enquiry is already on record. Please avoid submitting it again.",
      );
    return reply(
      202,
      "Your enquiry has been saved for delivery. No need to submit it again.",
    );
  } catch {
    return reply(
      503,
      "We could not confirm your enquiry was saved. Please try again later.",
    );
  }
}
