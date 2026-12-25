import {
  createCipheriv,
  createDecipheriv,
  createHmac,
  randomBytes,
} from "node:crypto";
import postgres from "postgres";
import nodemailer from "nodemailer";

const enquiryRecipient = (env) =>
  env.ENQUIRY_TO?.trim() || "support@unifiedlive.co";

let client;
export function database() {
  client ??= postgres(process.env.DATABASE_URL, {
    max: 3,
    prepare: false,
    connect_timeout: 5,
    idle_timeout: 10,
  });
  return (statement, values = []) => client.unsafe(statement, values);
}
export function channels(env = process.env) {
  const mode = env.ENQUIRY_MODE;
  if (
    env.NODE_ENV !== "production" ||
    env.ENQUIRY_LIVE !== "yes" ||
    !env.DATABASE_URL ||
    !env.CRON_SECRET ||
    !env.SITE_URL?.startsWith("https://") ||
    !/^[a-f0-9]{64}$/i.test(env.ENQUIRY_KEY || "") ||
    !["email", "webhook", "both"].includes(mode)
  )
    return [];
  const list = mode === "both" ? ["email", "webhook"] : [mode];
  if (
    list.includes("email") &&
    (!env.SMTP_URL?.startsWith("smtps://") ||
      !env.ENQUIRY_FROM)
  )
    return [];
  if (
    list.includes("webhook") &&
    (!env.ENQUIRY_WEBHOOK?.startsWith("https://") || !env.ENQUIRY_TOKEN)
  )
    return [];
  return list;
}
export function fingerprint(value, key) {
  return createHmac("sha256", Buffer.from(key, "hex"))
    .update(value)
    .digest("hex");
}
function encrypt(text, key, ref) {
  const iv = randomBytes(12),
    cipher = createCipheriv("aes-256-gcm", Buffer.from(key, "hex"), iv);
  cipher.setAAD(Buffer.from(ref));
  const body = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64");
}
function decrypt(row, key) {
  const bytes = Buffer.from(row.payload, "base64");
  const d = createDecipheriv(
    "aes-256-gcm",
    Buffer.from(key, "hex"),
    bytes.subarray(0, 12),
  );
  d.setAAD(Buffer.from(row.ref));
  d.setAuthTag(bytes.subarray(12, 28));
  return JSON.parse(
    Buffer.concat([d.update(bytes.subarray(28)), d.final()]).toString("utf8"),
  );
}
export async function withinLimit(query, ip, key) {
  const bucket = fingerprint(ip, key);
  const [r] = await query(
    `INSERT INTO enquiry_rates VALUES($1,1,now()+interval '1 minute')
 ON CONFLICT(bucket) DO UPDATE SET hits=CASE WHEN enquiry_rates.expires<now() THEN 1 ELSE enquiry_rates.hits+1 END,
 expires=CASE WHEN enquiry_rates.expires<now() THEN now()+interval '1 minute' ELSE enquiry_rates.expires END RETURNING hits`,
    [bucket],
  );
  return r.hits <= 6;
}
export async function queue(query, data, list, env = process.env) {
  const hours = Number(env.ENQUIRY_TTL_HOURS || 24);
  if (!Number.isInteger(hours) || hours < 1 || hours > 168)
    throw Error("Invalid retention");
  const text = JSON.stringify(data);
  const rows = list.map((dest) => {
    const ref = fingerprint(dest + ":" + text, env.ENQUIRY_KEY);
    return { ref, dest, body: encrypt(text, env.ENQUIRY_KEY, ref) };
  });
  // A single statement commits all requested destinations together.
  const added = await query(
    `INSERT INTO enquiry_delivery(ref,destination,payload,expires)
 SELECT ref,dest,body,now()+$2::int * interval '1 hour' FROM jsonb_to_recordset($1::jsonb) AS x(ref text,dest text,body text)
 ON CONFLICT DO NOTHING RETURNING ref`,
    [JSON.stringify(rows), hours],
  );
  return added.length;
}
export async function deliver(destination, data, ref, env) {
  if (destination === "webhook") {
    const safe = env.WEBHOOK_DEDUPLICATES === "yes";
    try {
      const res = await fetch(env.ENQUIRY_WEBHOOK, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + env.ENQUIRY_TOKEN,
          "Idempotency-Key": ref,
        },
        redirect: "error",
        signal: AbortSignal.timeout(8500),
        body: JSON.stringify(data),
      });
      if (res.ok) return "sent";
      if (
        res.status === 429 ||
        res.status === 503 ||
        (safe && res.status >= 500)
      )
        return "retry";
      return "review";
    } catch {
      return safe ? "retry" : "review";
    }
  }
  const smtp = new URL(env.SMTP_URL);
  smtp.searchParams.set("connectionTimeout", "8000");
  smtp.searchParams.set("greetingTimeout", "8000");
  smtp.searchParams.set("socketTimeout", "12000");
  const mail = nodemailer.createTransport(smtp.href, {
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  try {
    const result = await mail.sendMail({
      from: env.ENQUIRY_FROM,
      to: enquiryRecipient(env),
      replyTo: data.email,
      subject: "UnifiedLive website enquiry",
      text: Object.entries(data)
        .map(([k, v]) => k + " — " + v)
        .join("\n"),
      headers: { "X-Enquiry-Reference": ref },
    });
    return result.accepted.length && !result.rejected.length
      ? "sent"
      : "review";
  } catch (err) {
    return (err.responseCode >= 400 && err.responseCode < 500) ||
      ["EDNS", "ECONNREFUSED"].includes(err.code)
      ? "retry"
      : "review";
  } finally {
    mail.close();
  }
}
export async function drain(query, env, send = deliver, limit = 5) {
  await query("DELETE FROM enquiry_rates WHERE expires<=now()");
  await query(
    "UPDATE enquiry_delivery SET state='expired',payload=NULL WHERE payload IS NOT NULL AND expires<=now()",
  );
  await query(
    "DELETE FROM enquiry_delivery WHERE payload IS NULL AND created<now()-interval '24 hours'",
  );
  // Lost worker after dispatch is ambiguous. Never blindly repeat an SMTP submission.
  await query(
    "UPDATE enquiry_delivery SET state='review' WHERE state='sending' AND due<=now()",
  );
  let processed = 0;
  for (; processed < limit; processed++) {
    const [row] =
      await query(`UPDATE enquiry_delivery SET state='sending',attempts=attempts+1,due=now()+interval '5 minutes'
   WHERE ref=(SELECT ref FROM enquiry_delivery WHERE state='ready' AND due<=now() AND expires>now() ORDER BY due LIMIT 1 FOR UPDATE SKIP LOCKED) RETURNING *`);
    if (!row) break;
    let state = "review";
    try {
      if (channels(env).includes(row.destination))
        state = await send(
          row.destination,
          decrypt(row, env.ENQUIRY_KEY),
          row.ref,
          env,
        );
    } catch {
      state = "review";
    }
    const delay = [1, 5, 15, 60, 180][row.attempts - 1];
    if (state === "retry") state = delay ? "ready" : "review";
    await query(
      `UPDATE enquiry_delivery SET state=$2,payload=CASE WHEN $2='sent' THEN NULL ELSE payload END,
   due=now()+$3::int*interval '1 minute' WHERE ref=$1 AND state='sending'`,
      [row.ref, state, delay || 0],
    );
  }
  const [r] = await query(
    "SELECT count(*)::int AS attention FROM enquiry_delivery WHERE state IN ('review','expired') OR (payload IS NOT NULL AND expires<now()+interval '30 minutes')",
  );
  if (r.attention)
    console.error("UnifiedLive enquiries requiring review", r.attention);
  return { processed, attention: r.attention };
}
