import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import {
  channels,
  drain,
  queue,
  withinLimit,
  deliver,
} from "../src/lib/delivery.mjs";
const env = {
  NODE_ENV: "production",
  SITE_URL: "https://test.invalid",
  ENQUIRY_MODE: "both",
  ENQUIRY_LIVE: "yes",
  DATABASE_URL: "mock",
  ENQUIRY_KEY: "ab".repeat(32),
  CRON_SECRET: "test",
  SMTP_URL: "smtps://test.invalid",
  ENQUIRY_TO: "to@test.invalid",
  ENQUIRY_FROM: "from@test.invalid",
  ENQUIRY_WEBHOOK: "https://test.invalid",
  ENQUIRY_TOKEN: "unused",
};
const data = {
  first: "Test",
  message: "Private contents",
  email: "example@test.invalid",
};
test("all modes, missing credentials and development lockout", () => {
  assert.deepEqual(channels(env), ["email", "webhook"]);
  for (const mode of channels(env))
    assert.deepEqual(channels({ ...env, ENQUIRY_MODE: mode }), [mode]);
  for (const patch of [
    { ENQUIRY_KEY: "" },
    { SMTP_URL: "" },
    { NODE_ENV: "development" },
    { ENQUIRY_TOKEN: "" },
    { ENQUIRY_LIVE: "no" },
  ])
    assert.deepEqual(channels({ ...env, ...patch }), []);
});
test("timeouts require receiver deduplication before replay", async (t) => {
  t.mock.method(globalThis, "fetch", async () => {
    throw Error("timeout");
  });
  assert.equal(await deliver("webhook", data, "test", env), "review");
  assert.equal(
    await deliver("webhook", data, "test", {
      ...env,
      WEBHOOK_DEDUPLICATES: "yes",
    }),
    "retry",
  );
});
test("persist, retry only failed destinations, deduplicate and erase contents", async () => {
  const db = new PGlite();
  const q = async (sql, args) => (await db.query(sql, args)).rows;
  try {
    await db.exec(await readFile("scripts/schema.sql", "utf8"));
    for (let i = 0; i < 7; i++)
      assert.equal(await withinLimit(q, "local", env.ENQUIRY_KEY), i < 6);
    const push = () => queue(q, data, channels(env), env);
    assert.deepEqual((await Promise.all([push(), push()])).sort(), [0, 2]);
    const records = () => q("SELECT * FROM enquiry_delivery");
    assert.ok(!JSON.stringify(await records()).includes(data.message));
    let calls = [];
    const send = async (dest, value, id) => {
      assert.deepEqual(value, data);
      calls.push([dest, id]);
      return dest === "email" ? "sent" : "retry";
    };
    await drain(q, env, send);
    assert.equal(calls.length, 2);
    assert.equal(
      (await records()).find((r) => r.destination === "email").payload,
      null,
    );
    const snapshot = await db.dumpDataDir();
    const after = await PGlite.create({ loadDataDir: snapshot });
    try {
      const query = async (sql, args) => (await after.query(sql, args)).rows;
      await query("UPDATE enquiry_delivery SET due=now()");
      await drain(query, env, async (dest, value, id) => {
        assert.equal(id, calls.find((c) => c[0] === "webhook")[1]);
        assert.equal(dest, "webhook");
        assert.deepEqual(value, data);
        calls.push([dest, id]);
        return "sent";
      });
      assert.equal(calls.length, 3);
      assert.equal(
        (
          await query(
            "SELECT * FROM enquiry_delivery WHERE payload IS NOT NULL",
          )
        ).length,
        0,
      );
    } finally {
      await after.close();
    }
    await q("UPDATE enquiry_delivery SET due=now(),attempts=5");
    assert.equal((await drain(q, env, send)).attention, 1);
    await q("UPDATE enquiry_delivery SET expires=now()");
    await drain(q, env, send);
    assert.ok((await records()).every((r) => r.payload === null));
  } finally {
    await db.close();
  }
});
test("email transport handles an accepted message, temporary rejection and uncertain timeout", async (t) => {
  const { default: mail } = await import("nodemailer");
  let response;
  t.mock.method(mail, "createTransport", () => ({
    sendMail: async (m) => {
      assert.equal(m.replyTo, data.email);
      if (response instanceof Error) throw response;
      return response;
    },
    close: () => {},
  }));
  response = { accepted: [env.ENQUIRY_TO], rejected: [] };
  assert.equal(await deliver("email", data, "mail", env), "sent");
  response = Object.assign(new Error("temporary"), { responseCode: 451 });
  assert.equal(await deliver("email", data, "mail", env), "retry");
  response = Object.assign(new Error("timeout"), { code: "ETIMEDOUT" });
  assert.equal(await deliver("email", data, "mail", env), "review");
});
