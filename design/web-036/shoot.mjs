// WEB-036: screenshots of the three mock-ups at 1440 x 900 (viewport) and 390 (full page).
// Run from the repo root: node design/web-036/shoot.mjs
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const require = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = require("playwright-core");
const here = path.dirname(fileURLToPath(import.meta.url));
const dirs = ["a-sommaire", "b-plateau", "c-cinq-murs"];

const browser = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
for (const d of dirs) {
  const url = pathToFileURL(path.join(here, d, "index.html")).href;
  for (const [w, h, full] of [[1440, 900, d === "a-sommaire"], [390, 844, true]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(here, d, `${d}-${w}.png`), fullPage: full });
    await page.close();
  }
}
await browser.close();
