import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
const { POST } = createRequire(import.meta.url)(
  "../.next/server/app/api/enquiry/route.js",
).routeModule.userland;
test("56 offline pages and local assets", () => {
  const paths = fs
    .readdirSync("preview", { recursive: true })
    .filter((p) => p.endsWith(".html"));
  assert.equal(paths.length, 56);
  for (const path of paths) {
    let h = fs.readFileSync("preview/" + path, "utf8");
    assert.doesNotMatch(h, /Unified Systems/i);
    assert.doesNotMatch(h, /id="enquiry"|\/api\/enquiry|contact\.html\?interest/);
    assert.match(h, /src="[^"]*logo-dark\.svg"/);
    if (path === "contact.html") {
      assert.doesNotMatch(h, /<form\b/);
      assert.match(h, /href="mailto:[^"]+"/);
      assert.match(h, /1 Reid Avenue/);
      assert.match(h, /Westmead NSW 2145/);
      assert.match(h, /4th Floor Shreyas Building/);
      assert.match(h, /Madame Cama Road/);
      assert.match(h, /Mumbai 400020/);
    }
    assert.ok(
      h.includes("<title>") &&
        h.includes("<h1") &&
        h.includes('name="description"'),
      path,
    );
    for (const [, s] of h.matchAll(/(?:href|src)="([^"#?]+)/g))
      if (!/^(https:|mailto:|tel:)/i.test(s))
        assert.ok(
          fs.existsSync(
            new URL(
              "../preview/" + path.replace(/[^/]+$/, "") + s,
              import.meta.url,
            ),
          ),
          s,
        );
  }
});
test("disabled delivery, malformed input and bot trap", async () => {
  process.env.SITE_URL = "https://test.invalid";
  delete process.env.ENQUIRY_TOKEN;
  let data = {
    first: "Test",
    last: "Only",
    company: "Example",
    email: "test@example.com",
    phone: "",
    country: "Australia",
    interest: "Support",
    project: "Audit",
    locations: "",
    timeframe: "",
    message: "Test message for an office",
    privacy: "on",
    website: "",
  };
  async function send(changes = {}) {
    return (
      await POST(
        new Request("https://test.invalid/api/enquiry", {
          method: "POST",
          headers: {
            origin: "https://test.invalid",
            "content-type": "application/json",
          },
          body: JSON.stringify({ ...data, ...changes }),
        }),
      )
    ).status;
  }
  assert.equal(await send(), 503);
  assert.equal(await send({ email: "x" }), 400);
  assert.equal(await send({ website: "spam" }), 400);
});
