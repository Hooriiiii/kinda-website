// WEB-038: builds public/og-kinda.png, the share card: the pale (rose-50 #FFF7FA) KINDA logo from
// public/kinda-logo.svg on the flat rose-500 (#FD8BC3), 1200 x 630, no gradient (brandboard 06).
// Usage: node tests/web-038-og.mjs   (run from the repo root; sharp comes with Astro)
import fs from "fs";
import sharp from "sharp";

const W = 1200, H = 630;
const src = fs.readFileSync("public/kinda-logo.svg", "utf8");
const inner = src.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/fill="#FD8BC3"/gi, 'fill="#FFF7FA"');
const [vw, vh] = src.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
const lw = 760; // logo width
const s = lw / vw;
const x = (W - lw) / 2, y = (H - vh * s) / 2;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="#FD8BC3"/>
<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>
</svg>`;
await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toFile("public/og-kinda.png");
const m = await sharp("public/og-kinda.png").metadata();
console.log(`public/og-kinda.png ${m.width}x${m.height} ${fs.statSync("public/og-kinda.png").size} bytes`);
