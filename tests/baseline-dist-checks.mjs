// Static checks on a built dist/ directory. Usage: node tests/baseline-dist-checks.mjs [distDir]
// Exit code 1 when a check fails. Run against a deliberately broken copy to prove the checks can fail.
import fs from "fs";
import path from "path";
const dist = process.argv[2] || "dist";
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const pages = walk(dist).filter((f) => f.endsWith(".html"));
const ENGLISH = /(Here are \d+ principles|you can always expect|The page you.re looking for|Let.s get you back|Lorem ipsum|Elias Vent|Startfrom)/i;
let fails = 0;
const fail = (p, m) => { fails++; console.log(`FAIL ${path.relative(dist, p)}: ${m}`); };
for (const p of pages) {
  const h = fs.readFileSync(p, "utf8").replace(/<script[\s\S]*?<\/script>/g, "");
  const text = h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const m = text.match(ENGLISH) || h.replace(/<\/?span[^>]*>/g, "").replace(/\s+/g, " ").match(ENGLISH);
  if (m) fail(p, `leftover English/template text "${m[0]}"`);
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fail(p, `${h1} h1`);
  const t = (h.match(/<title>([^<]*)/) || [])[1] || "";
  if (!t || t.length > 60) fail(p, `title length ${t.length} ("${t}")`);
  const d = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  if (d.length < 70 || d.length > 160) fail(p, `description length ${d.length}`);
  if (!/<html[^>]*lang="fr"/.test(h)) fail(p, "html lang is not fr");
  if (!/rel="canonical"/.test(h)) fail(p, "no canonical");
  for (const i of h.match(/<img[^>]*>/g) || []) if (!/ alt=/.test(i)) fail(p, `img without alt ${i.slice(0, 60)}`);
  for (const i of h.match(/<img[^>]*>/g) || []) if (!/ width=/.test(i)) { fail(p, "img without width/height (CLS risk)"); break; }
}
if (!fs.existsSync(path.join(dist, "sitemap-index.xml"))) { fails++; console.log("FAIL no sitemap-index.xml"); }
console.log(`${pages.length} pages checked, ${fails} failures`);
process.exit(fails ? 1 : 0);
