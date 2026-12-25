import { chromium } from "playwright";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    baseURL: process.env.TEST_URL || "http://127.0.0.1:3742",
  });
  page.on("pageerror", (e) => console.log(e.message));
  for (const width of [1440, 390, 768, 1024, 320]) {
    await page.setViewportSize({ width, height: width > 1000 ? 960 : 844 });
    await page.goto(process.argv[2] || "/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    fs.mkdirSync(process.env.OUT || ".taste-skill", { recursive: true });
    const path =
      (process.env.OUT || ".taste-skill") + "/home-" + width + ".jpg";
    await page.screenshot({ path, quality: 90 });
    console.log(path, fs.statSync(path).size);
  }
} finally {
  await browser.close();
}
