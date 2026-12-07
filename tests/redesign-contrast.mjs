// WCAG contrast of the token pairs in src/styles/global.css. Exit 1 on a failing pair. --break adds a known-bad pair.
const L = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const cr = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const T = { r50: "#fff7fa", r100: "#fedcec", r500: "#fd8bc3", r700: "#d6438b", p900: "#3a0f26", p950: "#2a0a1b", m500: "#7a5468" };
const pairs = [
  ["ink prune-900 on pale", T.p900, T.r50, 4.5], ["ink prune-900 on soft", T.p900, T.r100, 4.5],
  ["ink prune-900 on rose", T.p900, T.r500, 4.5], ["ink rose-50 on night", T.r50, T.p950, 4.5],
  ["muted mauve-500 on pale", T.m500, T.r50, 4.5], ["muted mauve-500 on soft", T.m500, T.r100, 4.5],
  ["muted rose-100 on night", T.r100, T.p950, 4.5], ["btn rose-50 on prune-900", T.r50, T.p900, 4.5],
  ["etiquette--fill prune-950 on rose-500 (night)", T.p950, T.r500, 4.5], ["focus prune-900 on pale (3:1)", T.p900, T.r50, 3],
  ["focus rose-500 on night (3:1)", T.r500, T.p950, 3], ["INFO mark rose-500 on pale (decorative highlight, text stays prune)", T.r500, T.r50, 0],
  ["rose-700 on pale (ordinals >= 24px, 3:1)", T.r700, T.r50, 3], ["rose-700 on soft (3:1)", T.r700, T.r100, 3],
  ["INFO rose-500 as text on pale would fail: charter forbids it", T.r500, T.r50, 0],
];
if (process.argv.includes("--break")) pairs.push(["BREAK rose-500 on rose-100", T.r500, T.r100, 4.5]);
let f = 0;
for (const [n, a, b, min] of pairs) { const r = cr(a, b); const ok = r >= min; if (!ok) f++; console.log(`${ok ? "PASS" : "FAIL"} ${r.toFixed(2).padStart(5)} (min ${min}) ${n}`); }
process.exit(f ? 1 : 0);
