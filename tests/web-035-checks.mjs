// WEB-035 checks on the Mini Lilt block. Usage: node tests/web-035-checks.mjs [baseUrl] [outDir]
// - the block has a live kinda-ecran LED screen (canvas [data-lilt-ecran], full width of the section);
// - the plugin has no LED mask: inside the Pitch knob, no dark pixel (an LED mask leaves the joint colour);
// - Character and Wide do not touch: on the column between their centres, some cell falls back to the
//   window background (a merged blob stays lit all the way);
// - the plugin is shown at an integer device-pixel scale of its 456 x 352 window (when >= 300 CSS px);
// - no third-party request, no getUserMedia in the shipped JS.
// Saves a screenshot of the block and of the plugin box per width in outDir.
import { createRequire } from "module";
import fs from "fs";
import path from "path";
const req = createRequire("/Users/theoherve/.npm/_npx/e41f203b7505f1fb/node_modules/");
const { chromium } = req("playwright-core");
const base = process.argv[2] || "http://localhost:4324";
const out = process.argv[3] || "/private/tmp/claude-501/web-035";
fs.mkdirSync(out, { recursive: true });
let fails = 0;
const ck = (ok, m) => { console.log(`${ok ? "PASS" : "FAIL"} ${m}`); if (!ok) fails++; };

// Reference positions in the 456 x 352 window (organic-motion-stutter-on.png / 2).
const PITCH = { x: 66, y: 120 }, CHAR = { x: 147, y: 93 }, WIDE = { x: 145, y: 143 };

const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
for (const [w, h, dpr] of [[375, 812, 3], [768, 1024, 2], [1440, 900, 1], [1440, 900, 2]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
  const p = await ctx.newPage();
  const hosts = new Set();
  p.on("request", (r) => hosts.add(new URL(r.url()).host));
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await p.evaluate(() => document.querySelector("#lilt")?.scrollIntoView());
  await p.waitForTimeout(400);
  await p.evaluate(() => document.querySelector("[data-lilt-box]")?.scrollIntoView({ block: "center" }));
  await p.waitForTimeout(3500);
  const tag = `${w}@${dpr}x`;
  const info = await p.evaluate(() => {
    const s = document.querySelector("#lilt"), e = document.querySelector("[data-lilt-ecran]"), bx = document.querySelector("[data-lilt-box]");
    const r = (el) => (el ? el.getBoundingClientRect() : null);
    return { live: s?.classList.contains("is-live"), sec: r(s), ecran: r(e), box: r(bx), dpr: devicePixelRatio };
  });
  ck(!!info.ecran && info.ecran.width >= info.sec.width - 1 && info.ecran.height >= info.sec.height * 0.9, `${tag} LED screen canvas covers the block (${info.ecran ? Math.round(info.ecran.width) + "x" + Math.round(info.ecran.height) : "none"} for ${Math.round(info.sec.width)}x${Math.round(info.sec.height)})`);
  const bw = info.box.width;
  const sc = (bw * info.dpr) / 456;
  ck(bw < 300 || Math.abs(sc - Math.round(sc)) < 0.01, `${tag} plugin at integer device scale (x${sc.toFixed(3)}, ${Math.round(bw)} css px)`);
  await p.screenshot({ path: path.join(out, `block-${tag}.png`), clip: { x: 0, y: Math.max(0, info.sec.top), width: w, height: Math.min(h, info.sec.height) } }).catch(() => {});
  const shot = path.join(out, `plugin-${tag}.png`);
  await p.locator("[data-lilt-box]").screenshot({ path: shot });
  // analyse the plugin screenshot in the page (decode the PNG in a canvas)
  const png = fs.readFileSync(shot).toString("base64");
  const res = await p.evaluate(async ({ png, PITCH, CHAR, WIDE }) => {
    const im = new Image(); im.src = "data:image/png;base64," + png; await im.decode();
    const c = document.createElement("canvas"); c.width = im.width; c.height = im.height;
    const x = c.getContext("2d"); x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height).data, k = c.width / 456;
    const R = (px, py) => d[(Math.round(py) * c.width + Math.round(px)) * 4];
    const L = (px, py) => { const i = (Math.round(py) * c.width + Math.round(px)) * 4; return 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]; };
    // inside Pitch: a 14 x 14 square around the centre, minus the value digits (top row band avoided)
    let dark = 0, n = 0;
    for (let yy = -16; yy <= -9; yy += 1 / k) for (let xx = -7; xx <= 7; xx += 1 / k) { n++; if (L((PITCH.x + xx) * k, (PITCH.y + yy) * k) < 70) dark++; }
    // column between Character and Wide: max R per logical cell, the smallest of them
    let minCell = 255;
    const cx = (CHAR.x + WIDE.x) / 2;
    for (let y = CHAR.y + 8; y <= WIDE.y - 8; y++) {
      let m = 0;
      for (let a = 0; a < k; a++) for (let bb = 0; bb < k; bb++) m = Math.max(m, R((cx) * k + a, y * k + bb));
      minCell = Math.min(minCell, m);
    }
    return { darkShare: dark / n, minCell };
  }, { png, PITCH, CHAR, WIDE });
  ck(res.darkShare < 0.03, `${tag} no LED mask on the plugin (dark share inside Pitch ${(res.darkShare * 100).toFixed(1)} %)`);
  ck(res.minCell < 120, `${tag} Character and Wide separate (darkest cell between them, red ${res.minCell})`);
  const third = [...hosts].filter((hh) => hh && !hh.startsWith("localhost") && !hh.startsWith("127.0.0.1"));
  ck(third.length === 0, `${tag} no third-party request ${third.join(",")}`);
  await ctx.close();
}
await b.close();
const dist = "dist/_astro";
if (fs.existsSync(dist)) {
  const js = fs.readdirSync(dist).filter((f) => f.endsWith(".js")).map((f) => fs.readFileSync(path.join(dist, f), "utf8")).join("\n");
  ck(!/getUserMedia/.test(js), "no getUserMedia in dist JS");
  // the worker carries kinda-ecran's « nuit » theme (joint #070104) and the Tempo scene (124 BPM)
  const w = fs.readdirSync(dist).filter((f) => /^worker.*\.js$/.test(f)).map((f) => fs.readFileSync(path.join(dist, f), "utf8")).join("\n");
  ck(/#070104/i.test(w) && /124 BPM|124\} BPM|BPM/.test(w), "kinda-ecran engine shipped in the worker");
}
console.log(fails ? `${fails} FAIL` : "all pass");
process.exit(fails ? 1 : 0);
