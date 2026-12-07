// Usage: node tests/redesign-e2e.mjs [baseUrl] [--break]
// Screenshots at 375/768/1440 (JS on) + 1440 no-JS, axe, horizontal-overflow check, W-005 text scan.
import { createRequire } from "module";
import fs from "fs";
const req = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = req("playwright-core");
const axeSrc = fs.readFileSync("/Users/theoherve/.npm/_npx/8003d8991b0d346b/node_modules/axe-core/axe.min.js", "utf8");
const base = process.argv[2] || "http://localhost:4324";
const BREAK = process.argv.includes("--break");
let fails = 0;
const ck = (ok, m) => { console.log(`${ok ? "PASS" : "FAIL"} ${m}`); if (!ok) fails++; };
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
for (const [w, h] of [[375, 812], [768, 1024], [1440, 900]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, javaScriptEnabled: true, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  await p.goto(base + "/", { waitUntil: "networkidle" });
  // scroll through so reveals fire
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 200) { await p.mouse.wheel(0, 200); await p.waitForTimeout(150); }  // wheel, like a user: reveals fire
  await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(1200);
  if (BREAK) await p.evaluate(() => { document.body.insertAdjacentHTML("beforeend", '<div style="width:3000px;height:5px"></div><button style="color:#eee;background:#fff"></button><img src="x.png">'); });
  await p.screenshot({ path: `tests/screenshots/redesign-${w}.png`, fullPage: true });
  const sw = await p.evaluate(() => document.documentElement.scrollWidth);
  ck(sw <= w, `${w}px no horizontal overflow (scrollWidth ${sw})`);
  ck(errs.length === 0, `${w}px no console/page errors ${errs.slice(0, 2).join("|")}`);
  await p.evaluate(axeSrc);
  const r = await p.evaluate(() => axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }));
  const bad = r.violations.filter((v) => ["serious", "critical"].includes(v.impact));
  for (const v of bad) for (const n of v.nodes) console.log("   node", n.target.join(" "), (n.any[0]||{}).message);
  ck(bad.length === 0, `${w}px axe serious/critical = ${bad.length} ${bad.map((v) => v.id + "x" + v.nodes.length).join(",")}`);
  const minor = r.violations.filter((v) => !["serious", "critical"].includes(v.impact));
  if (minor.length) console.log(`   info ${w}px axe moderate/minor: ${minor.map((v) => v.id + "(" + v.impact + ")x" + v.nodes.length).join(", ")}`);
  const small = await p.evaluate(() => [...document.querySelectorAll("a,button,input,summary")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.width < 24 || r.height < 24) && getComputedStyle(e).visibility !== "hidden"; }).map((e) => e.outerHTML.slice(0, 70)));
  ck(small.length === 0, `${w}px targets >= 24px (${small.length}) ${small.slice(0, 2).join(" | ")}`);
  if (w === 1440) {
    const txt = await p.evaluate(() => document.body.innerText);
    fs.writeFileSync("/private/tmp/claude-501/home-text.txt", txt);
  }
  await ctx.close();
}
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
const p = await ctx.newPage(); await p.goto(base + "/", { waitUntil: "load" });
await p.screenshot({ path: "tests/screenshots/redesign-1440-nojs.png", fullPage: true });
const vis = await p.evaluate(() => { const hs = [...document.querySelectorAll("h1,h2")]; return hs.filter((e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return s.opacity === "0" || s.visibility === "hidden" || r.height === 0; }).map((e) => e.textContent.trim().slice(0, 40)); });
ck(vis.length === 0, `no-JS headings visible (hidden: ${vis.join("|")})`);
await b.close();
console.log(fails ? `${fails} FAIL` : "all pass"); process.exit(fails ? 1 : 0);
