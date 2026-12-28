import { chromium } from "playwright";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
try {
  const page = await browser.newPage({ baseURL: process.env.TEST_URL });
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on("pageerror", (e) => {
    console.log(e.message);
    errors.push(e.message);
  });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
    for (const [name, path] of Object.entries({
      home: "/",
      solution: "/solutions/meeting-rooms",
      finder: "/solution-finder",
      directory: "/technology-ecosystem",
      guide: "/resources/insights/monitoring",
      support: "/services/managed-services-operations",
      contact: "/contact",
    })) {
      await page.goto(path);
      await page.waitForFunction(
        () => !!document.querySelector("#hamb")?.onclick,
      );
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({
        path: "docs/" + name + "-" + width + ".jpg",
        quality: 89,
      });
      if (name === "home") {
        for (const selector of [
          ".intro",
          ".eco",
          ".dash",
          ".divisionLinks",
          ".cards",
          "footer",
        ]) {
          await page
            .locator(selector)
            .first()
            .evaluate((e) => e.scrollIntoView({ block: "center" }));
          await page.waitForTimeout(150);
          await page.screenshot({
            path: "docs/" + selector.replace(".", "") + "-" + width + ".jpg",
            quality: 84,
          });
        }
        await page.evaluate(() => scrollTo(0, 0));
        if (width === 390) await page.click("#hamb");
        await page.locator("nav summary").first().click();
        await page.screenshot({
          path: "docs/menu-" + width + ".jpg",
          quality: 87,
        });
        await page.locator('nav a[href="/solutions/meeting-rooms"]').click();
        await page.waitForURL("**/solutions/meeting-rooms");
        await page.locator(".workflow button").last().click();
        await page.locator("main details summary").first().click();
      }
    }
  }
  await page.goto(pathToFileURL("UnifiedLive_Preview.html").href);
  const frame = page.frameLocator("iframe");
  await frame.locator(".copy a").first().click();
  await frame.locator(".choose a").click();
  await frame.locator("#finder").waitFor();
  for (const sel of await frame.locator("#finder select").all())
    await sel.selectOption({ index: 1 });
  await frame.locator("#finder button").first().click();
  const draft = await frame.locator("#matches .btn").getAttribute("href");
  assert.match(draft, /^mailto:.*Environment/);
  await frame.locator("footer .officeLink").click();
  await frame.locator(".directEmail").waitFor();
  assert.equal(await frame.locator("address").count(), 2);
  assert.equal(await frame.locator("form").count(), 0);
  assert.deepEqual(errors, []);
  console.log("Navigation, workflow, FAQ and portable preview passed.");
} finally {
  await browser.close();
}
