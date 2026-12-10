// After `astro build` with BASE_PATH set: prefixes the root-absolute links Astro does not rewrite itself
// (public/ files and page links written as "/..." in site.json, content and components) with the base.
// Usage: BASE_PATH=/kinda-website node scripts/pages-base.mjs
// shortcut: matches only paths starting with a public/ entry, "/#" or "/" alone; a new top-level route
// needs adding to ROUTES.
import fs from "fs";
import path from "path";

const base = (process.env.BASE_PATH || "").replace(/\/$/, "");
if (!base) process.exit(0);
const ROUTES = [];
const roots = [...fs.readdirSync("public"), ...ROUTES].map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
// before the path: a quote, &quot;, "(", "," or whitespace (srcset); after: a public entry, "#", or the end of the link
const re = new RegExp(`(["'(,\\s]|&quot;)\\/(?=(?:${roots.join("|")})(?:[/"'?#)\\s&]|$)|#|["'&])`, "g");
let n = 0;
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) walk(f);
    else if (/\.(html|css|js|mjs|json|webmanifest)$/.test(e.name)) {
      const s = fs.readFileSync(f, "utf8");
      const t = s.replace(re, (_, pre) => (n++, `${pre}${base}/`));
      if (t !== s) fs.writeFileSync(f, t);
    }
  }
};
walk("dist");
console.log(`pages-base: ${n} links prefixed with ${base}`);
if (n === 0) { console.error("pages-base: nothing rewritten, the pattern no longer matches the build"); process.exit(1); }
