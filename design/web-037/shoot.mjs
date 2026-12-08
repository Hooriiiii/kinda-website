// WEB-037: screenshots of the built « Cinq murs » block (direction B, le plateau), next to the mock.
// Usage (from the repo root, a built site served at baseUrl): node design/web-037/shoot.mjs <baseUrl> <tag>
// tag = the screen theme of that build (nuit | rose). Writes design/web-037/<tag>-<width>[-<slice>].png.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";

const require = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = require("playwright-core");
const here = path.dirname(fileURLToPath(import.meta.url));
const base = process.argv[2] || "http://localhost:4324";
const tag = process.argv[3] || "nuit";

const go = (p, y) => p.evaluate((y) => (window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y)), y);
const browser = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
for (const [w, h, dpr] of [[1440, 900, 2], [768, 1024, 2], [375, 812, 3]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  if (w >= 810) {
    // the pinned stage, one shot per branch (slices 1..5)
    for (let i = 0; i < 5; i++) {
      const y = await page.evaluate((i) => {
        const wrap = document.querySelector("[data-plateau]");
        const r = wrap.getBoundingClientRect();
        return scrollY + r.top + ((i + 0.5) / 5) * (wrap.offsetHeight - innerHeight);
      }, i);
      await go(page, y);
      await page.waitForTimeout(1500);
      await page.screenshot({ path: path.join(here, `${tag}-${w}-${i + 1}.png`) });
    }
  } else {
    // the block from its top, then mid-way (sticky screen, bandeau 3 under it)
    const top = await page.evaluate(() => scrollY + document.querySelector("#branches").getBoundingClientRect().top);
    await go(page, top);
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(here, `${tag}-${w}.png`) });
    const y = await page.evaluate(() => {
      const c = document.getElementById("branch-2");
      const m = document.querySelector("[data-mast]");
      const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar-h")) || 56;
      return scrollY + c.getBoundingClientRect().top - bar - m.offsetHeight - 8;
    });
    await go(page, y);
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(here, `${tag}-${w}-sticky.png`) });
  }
  await page.close();
}
await browser.close();
