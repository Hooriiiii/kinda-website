// Regenerates the #lilt posters (WEB-039) from the live screen's reduced-motion still (the « affiche »):
//   node tests/web-039-posters.mjs [baseUrl]  -> public/lilt/kinda-plugin-{750,1440,2880}.{avif,webp}
// WEB-040: no pass hint on the posters (they also stand in without JS, where nothing passes), and the
// copy they were drawn from (the affiche: nom + gamme, grand + petit) goes to tests/web-040-posters.txt
// so tests/web-040-checks.mjs can tell when site.json moved on.
// Needs avifenc and cwebp (Homebrew). Phone poster: 375 x 812 at 2x; wide: 1440 x 900 at 1x and 2x.
import { createRequire } from "module";
import { execFileSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";
const req = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = req("playwright-core");
const base = process.argv[2] || "http://localhost:4391";
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "lilt-poster-"));
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
for (const [name, w, h, dpr] of [["750", 375, 812, 2], ["1440", 1440, 900, 1], ["2880", 1440, 900, 2]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" });
  // before the screen loads (it reads these on mount): the affiche without the pass hint
  await p.evaluate(() => { const r = document.querySelector("#lilt"); const t = JSON.parse(r.dataset.liltTextes); t.pluginInvite = t.pluginInviteTouch = ""; r.dataset.liltTextes = JSON.stringify(t); });
  await p.evaluate(() => { const y = scrollY + document.querySelector("#lilt").getBoundingClientRect().top; window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); });
  await p.waitForFunction(() => document.querySelector("#lilt").classList.contains("is-live"), null, { timeout: 8000 });
  // the page draws the seams over the poster: keep them out of the image
  await p.evaluate(() => document.querySelectorAll("#lilt [data-seam]").forEach((s) => { s.style.display = "none"; }));
  await p.waitForTimeout(500);
  const png = path.join(tmp, `${name}.png`);
  await p.locator("#lilt canvas").screenshot({ path: png });
  const out = path.resolve("public/lilt", `kinda-plugin-${name}`);
  execFileSync("cwebp", ["-quiet", "-q", "80", png, "-o", `${out}.webp`]);
  execFileSync("avifenc", ["-q", "60", "-s", "6", png, `${out}.avif`], { stdio: "ignore" });
  console.log(name, fs.statSync(`${out}.avif`).size, fs.statSync(`${out}.webp`).size);
  await ctx.close();
}
await b.close();
const { scenes } = JSON.parse(fs.readFileSync("src/content/site.json", "utf8")).lilt.ecran;
const [a, g] = ["nom", "gamme"].map((id) => scenes.find((s) => s.id === id));
fs.writeFileSync("tests/web-040-posters.txt", [a.grand, a.petit, g.grand, g.petit].join("\n") + "\n");
