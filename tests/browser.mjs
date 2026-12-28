import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readdirSync, writeFileSync } from "node:fs";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
const baseURL = process.env.TEST_URL || "http://localhost:3000";
const failures = [],
  issues = {},
  broken = new Set(),
  routes = new Set(),
  links = new Set();
const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
try {
  const page = await browser.newPage({ baseURL, reducedMotion: "reduce" });
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => failures.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("404"))
      failures.push(m.text().slice(0, 200));
  });
  page.on("response", (r) => {
    if (r.status() >= 400 && !r.url().includes("missing-page"))
      broken.add(r.url());
  });
  async function visit(path) {
    const r = await page.goto(path, { waitUntil: "load" });
    assert.equal(r.status(), 200, path);
    await page.waitForFunction(
      () => !!document.querySelector("#hamb")?.onclick,
    );
  }
  async function fits(path, w) {
    const dims = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      innerWidth,
    ]);
    if (dims[0] > dims[1] + 1) failures.push([path, w, dims]);
  }
  for (const file of readdirSync(".next/server/app", { recursive: true })) {
    if (file.endsWith(".html") && !file.startsWith("_"))
      routes.add(file === "index.html" ? "/" : "/" + file.slice(0, -5));
  }
  assert.equal(routes.size, 56);
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2400]) {
    await page.setViewportSize({ width, height: width > 1100 ? 960 : 844 });
    await visit("/");
    if (width <= 1100) await page.locator("#hamb").click();
    await page.locator("nav summary").first().press("Enter");
    assert.equal(await page.locator("nav details[open]").count(), 1);
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
    await page.locator(".divisionLinks button").last().click();
    assert.match(
      await page.locator(".divisions a:visible").getAttribute("href"),
      /managed-services-operations/,
    );
    await page.locator(".stages button").last().click();
    assert.equal(
      await page.locator(".stages .panel:visible h3").textContent(),
      "Optimise",
    );
    await page.locator(".dash details summary").first().click();
    assert.ok(await page.locator(".dash details p").first().isVisible());
    for (const el of await page.locator("[data-tabs] > .tabs button").all()) {
      await el.click();
      assert.equal(await el.getAttribute("aria-pressed"), "true");
    }
    await page.locator(".eco button").last().click();
    assert.equal(
      await page.locator(".eco h3:visible").textContent(),
      "Managed operations",
    );
    await page.selectOption("#status", "Attention");
    assert.equal(await page.locator(".stat:visible").count(), 2);
    for (const path of [
      "/",
      "/solutions",
      "/services",
      "/technologies",
      "/contact",
      "/open-source-solutions",
      "/technology-ecosystem",
      "/resources/insights/meeting-room-design",
    ]) {
      if (path !== "/") await visit(path);
      await fits(path, width);
    }
  }
  for (const route of routes) {
    await visit(route);
    assert.equal(await page.locator("h1").count(), 1, route);
    assert.ok((await page.title()).includes("UnifiedLive"), route);
    const local = await page.evaluate(() =>
      [...document.links]
        .filter((l) => l.origin === location.origin)
        .map((l) => l.pathname),
    );
    for (const link of local) links.add(link);
    await page.addScriptTag({ path: axe });
    const violations = await page.evaluate(async () =>
      (
        await window.axe.run(document, {
          runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
        })
      ).violations.map((v) => [v.id, v.nodes.slice(0, 2).map((n) => n.target)]),
    );
    if (violations.length) issues[route] = violations;
    await page.setViewportSize({ width: 390, height: 844 });
    await fits(route, 390);
    await page.setViewportSize({ width: 1440, height: 960 });
  }
  for (const l of links) if (!routes.has(l)) broken.add(l);
  await visit("/solution-finder");
  for (const el of await page.locator("#finder select").all())
    await el.selectOption({ index: 2 });
  await page.selectOption("[name=Environment]", "Office");
  await page.locator("[name=Technology]").first().check();
  await page.locator("[name=Service]").nth(1).check();
  await page.locator("[name=Service]").last().check();
  await page.locator("#finder button").first().click();
  assert.equal(
    await page
      .locator("#matches article:visible")
      .first()
      .getAttribute("data-solution"),
    "meeting-rooms",
  );
  const draft = new URL(
    await page.locator("#matches .btn").getAttribute("href"),
  );
  assert.equal(draft.protocol, "mailto:");
  assert.match(draft.searchParams.get("body"), /Managed services/);
  await visit("/contact");
  assert.equal(await page.locator("form").count(), 0);
  assert.equal(
    await page.locator(".directEmail").getAttribute("href"),
    "mailto:" + draft.pathname,
  );
  assert.equal(await page.locator(".officeClock:visible").count(), 2);
  const addresses = [
    "1 Reid Avenue, Westmead NSW 2145, Australia",
    "4th Floor Shreyas Building, Madame Cama Road, Mumbai 400020, India",
  ];
  for (const [index, address] of addresses.entries()) {
    const office = page.locator(".officeGrid article").nth(index);
    assert.equal(
      (await office.locator("address span").allTextContents()).join(", "),
      address,
    );
    const map = new URL(await office.locator("a").getAttribute("href"));
    assert.equal(map.searchParams.get("query"), address);
  }
  await visit("/technology-ecosystem");
  const filters = page.locator("#filters select");
  await filters.nth(1).selectOption("Open-source");
  await filters.nth(2).selectOption("Self-hosted");
  assert.ok((await page.locator("[data-cat]:visible").count()) > 8);
  await page.fill("#filters input", "zzzzzz");
  assert.equal(await page.locator("[data-cat]:visible").count(), 0);
  await page.click("#filters button");
  await page.waitForFunction(
    () => document.querySelectorAll("[data-cat]:not([hidden])").length > 90,
  );
  await visit("/open-source-solutions");
  const inputs = page.locator("fieldset").first().locator("input");
  await inputs.nth(1).fill("1000");
  await inputs.nth(2).fill("50");
  assert.equal(await page.locator("output").first().textContent(), "2,800");
  await page.click("#tco button");
  await page.waitForFunction(
    () => document.querySelector("output").textContent === "0",
  );
  await visit("/");
  const footerLinks = page.locator("footer a");
  for (const link of await footerLinks.all()) {
    await link.scrollIntoViewIfNeeded();
    assert.ok(
      await link.evaluate((el) => {
        const rect = el.getBoundingClientRect();
        return el.contains(
          document.elementFromPoint(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
          ),
        );
      }),
      await link.textContent(),
    );
  }
  assert.equal((await page.request.get("/api/delivery")).status(), 403);
  const bad = await page.goto("/missing-page");
  assert.equal(bad.status(), 404);
  const report = {
    routes: routes.size,
    linked: links.size,
    failures: [...new Set(failures)],
    issues,
    broken: [...broken],
  };
  console.log(JSON.stringify(report).slice(0, 1200));
  writeFileSync("docs/browser-results.json", JSON.stringify(report, null, 2));
  assert.equal(broken.size + failures.length + Object.keys(issues).length, 0);
} finally {
  await browser.close();
}
