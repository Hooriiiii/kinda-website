// WEB-038 before/after screenshots. Usage: node tests/web-038-shots.mjs <baseUrl> <outDir> <prefix>
// Viewport captures of plateau, Mini Lilt, mission, roadmap and contact at 375 x 812 and 1440 x 900.
import { createRequire } from "module";
import fs from "fs";
import path from "path";
const req = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = req("playwright-core");
const [base = "http://127.0.0.1:4351", out = "design/web-038", prefix = "after"] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const shots = [
  ["plateau", "#branches", 0],
  ["plateau-mid", "#branches", 0.45],
  ["lilt", "#lilt .lilt-fenetre", -0.2],
  ["lilt-top", "#lilt", -0.35],
  ["mission", "#vision", 0],
  ["roadmap", "#ou-on-va", 0],
  ["contact", "#contact", 0],
  ["hero", "#top", 0],
];
for (const [w, h] of [[375, 812], [1440, 900]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" });
  // walk once so reveals fire and the Lilt engine loads
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 400) { await p.mouse.wheel(0, 400); await p.waitForTimeout(60); }
  for (const [name, sel, k] of shots) {
    await p.evaluate(([sel, k]) => {
      const el = document.querySelector(sel);
      const r = el.getBoundingClientRect();
      // k >= 0: fraction of the section's scroll length; k < 0: put the top that much of a viewport below the top
      const y = k >= 0 ? scrollY + r.top + k * Math.max(0, el.offsetHeight - innerHeight) : scrollY + r.top + k * innerHeight;
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
    }, [sel, k]);
    await p.waitForTimeout(1400);
    await p.screenshot({ path: path.join(out, `${prefix}-${name}-${w}.png`) });
  }
  await ctx.close();
}
await b.close();
console.log("shots in", out);
