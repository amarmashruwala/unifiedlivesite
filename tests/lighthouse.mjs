import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import { writeFileSync } from "node:fs";
import desktop from "lighthouse/core/config/desktop-config.js";
const chrome = await chromeLauncher.launch({
  chromeFlags: ["--headless", "--disable-dev-shm-usage", "--no-first-run"],
});
try {
  const results = {};
  for (const [name, config] of [
    ["mobile", undefined],
    ["desktop", desktop],
  ]) {
    const { lhr } = await lighthouse(
      process.env.TEST_URL,
      {
        port: chrome.port,
        logLevel: "error",
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
      },
      config,
    );
    results[name] = {
      scores: Object.fromEntries(
        Object.entries(lhr.categories).map(([k, v]) => [
          k,
          Math.round(v.score * 100),
        ]),
      ),
      metrics: Object.fromEntries(
        [
          "largest-contentful-paint",
          "cumulative-layout-shift",
          "total-blocking-time",
        ].map((n) => [n, lhr.audits[n].displayValue]),
      ),
      issues: Object.values(lhr.audits)
        .filter((a) => a.score === 0 && a.scoreDisplayMode !== "informative")
        .map((a) => a.id),
    };
    console.log(results[name]);
  }
  writeFileSync("docs/lighthouse.json", JSON.stringify(results, null, 2));
} finally {
  await chrome.kill();
}
