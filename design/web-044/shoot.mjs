// WEB-044: full-page screenshots of the three minimal mock-ups at 1440 x 900 and 390 x 844.
// Run from the repo root: node design/web-044/shoot.mjs
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const require = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = require("playwright-core");
const here = path.dirname(fileURLToPath(import.meta.url));
const dirs = ["a-trois-temps", "b-cinq-verbes", "c-la-phrase"];

const browser = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
for (const d of dirs) {
  const url = pathToFileURL(path.join(here, d, "index.html")).href;
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(here, d, `${d}-${w}.png`), fullPage: true });
    await page.close();
  }
}
await browser.close();
