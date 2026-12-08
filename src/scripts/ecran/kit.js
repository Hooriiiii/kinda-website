// Repris de kinda-ecran/src/kit.js et src/formes.js (Théo) pour le site KINDA (WEB-035).
// Seulement ce que les scènes Mini Lilt utilisent, en rendu pixel (mode.hd = false dans kinda-ecran) :
// thème « nuit », courbes, hasard, logo KINDA animable lettre par lettre, étoile, étincelle, point,
// texte pixel 5 x 7, tramage de Bayer. Rien ne touche au DOM : tout tourne dans un Worker.
// Le tracé du logo est celui de la charte (le même que kinda-ecran/src/formes.js « logo-kinda »,
// déjà dans src/scripts/lilt/logo-forme.js) ; l'étoile vient de kinda-ecran/src/formes.js « etoile ».
// La police pixel est celle de kinda-ecran/src/police-pixel.js (copie du site : src/scripts/lilt/police-pixel.js).
import { LOGO_KINDA } from '../lilt/logo-forme.js';
import { textePixel as tp, largeur as lp } from '../lilt/police-pixel.js';

// ---- Couleurs : primitives du fichier Figma « Kinda » (Brandboard, palette 10:58) ----
export const C = {
  rose: '#FD8BC3', // rose-500
  pale: '#FFF7FA', // rose-50
  doux: '#FEDCEC', // rose-100
  profond: '#D6438B', // rose-700
  prune: '#3A0F26', // prune-900
  nuit: '#2A0A1B', // prune-950
  mauve: '#7A5468', // mauve-500
  noir: '#1D1D1D', // noir-900
};
// Thème « nuit » de kinda-ecran (rose sur prune) : les scènes ne lisent que ces rôles.
export const P = { nom: 'nuit', fond: '#160610', logo: C.rose, accent: C.profond, doux: C.doux, ombre: C.nuit, texte: C.pale, eclat: C.pale, surLogo: C.noir, surAccent: C.pale, joint: '#070104' };

// ---- Courbes ----
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const E = {
  out: (t) => 1 - (1 - t) ** 3,
  in: (t) => t * t * t,
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  back: (t) => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2,
  elastic: (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 2 ** (-10 * t) * Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1),
  bounce: (t) => {
    const n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t;
    if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
    return n * (t -= 2.625 / d) * t + 0.984375;
  },
};
export const fen = (t, a, b) => clamp((t - a) / (b - a));
export const hasard = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// ---- Formes de la charte ----
const ETOILE = { viewBox: [0, 0, 71.571974, 71.888775], paths: ['M 71.054688 24.476562 C 68.730469 28.238281 63.136719 27.222656 60.992188 32.46875 C 61.023438 32.652344 55.832031 36.347656 55.769531 36.46875 C 55.933594 42.550781 64.167969 49.054688 63.121094 54.882812 C 60.796875 67.929688 60.441406 63.382812 51.265625 60.9375 C 50.746094 60.800781 50.285156 60.488281 49.914062 60.101562 C 45.945312 55.878906 41.144531 59.039062 37.074219 54.644531 C 36.671875 54.210938 36 54.152344 35.523438 54.492188 C 28.5 59.726562 20.925781 67.945312 12.75 71.492188 C 12.023438 71.804688 11.160156 71.519531 10.707031 70.851562 C 7.863281 66.558594 9.101562 61.890625 10.53125 57.566406 C 10.621094 57.3125 10.667969 57.046875 10.699219 56.789062 C 11.144531 52.554688 11.875 48.023438 12.796875 44.503906 C 12.945312 43.953125 12.652344 43.382812 12.101562 43.191406 L 11.355469 42.9375 C 11.082031 42.847656 10.84375 42.699219 10.609375 42.523438 C 7.773438 40.359375 -0.457031 37.109375 0.0195312 33.15625 C 0.246094 28.757812 12.394531 26.65625 15.320312 24.777344 C 17.597656 22.332031 22.175781 19.332031 22.667969 15.949219 C 24.492188 8.390625 28.4375 -3.34375 35.019531 1.15625 C 37.539062 3.410156 42.023438 8.359375 43.902344 11.164062 C 46.09375 13.457031 49.882812 11.371094 52.757812 12.445312 C 59.113281 12.582031 72.5625 14.039062 71.023438 24.476562 Z M 71.054688 24.476562'] };
const bbox = (d) => {
  const n = d.match(/-?\d+\.?\d*/g).map(Number);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i + 1 < n.length; i += 2) {
    x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]);
    y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]);
  }
  return { x0, y0, x1, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
};
// Path2D créés au premier dessin (dans le Worker comme dans la page).
let F = null;
const formes = () => (F ??= {
  logo: { ...LOGO_KINDA, p2d: LOGO_KINDA.paths.map((d) => new Path2D(d)), bb: LOGO_KINDA.paths.map(bbox) },
  etoile: { ...ETOILE, p2d: ETOILE.paths.map((d) => new Path2D(d)) },
});
const ORDRE = [0, 4, 3, 2, 1, 5]; // K I N D A étoile
const SOL = 141; // ligne de base des lettres (bas du K)

// Logo KINDA centré en (cx, cy), haut de h pixels ; lettre(i) peut renvoyer dx, dy, rot, sx, sy, a,
// couleur, pivot ('centre' | 'sol'), cache.
export function logo(ctx, { cx, cy, h, couleur, lettre }) {
  const f = formes().logo;
  const [, , vw, vh] = f.viewBox;
  const k = h / vh;
  ORDRE.forEach((pi, i) => {
    const o = (lettre && lettre(i)) || {};
    if (o.cache || o.a === 0) return;
    const b = f.bb[pi];
    const px = b.cx, py = o.pivot === 'sol' ? Math.min(b.y1, SOL) : b.cy;
    ctx.save();
    ctx.globalAlpha *= o.a ?? 1;
    ctx.translate(cx + (px - vw / 2) * k + (o.dx || 0), cy + (py - vh / 2) * k + (o.dy || 0));
    if (o.rot) ctx.rotate(o.rot);
    ctx.scale(k * (o.sx ?? 1), k * (o.sy ?? 1));
    ctx.translate(-px, -py);
    ctx.fillStyle = o.couleur || couleur;
    ctx.fill(f.p2d[pi]);
    ctx.restore();
  });
  return { w: vw * k, h };
}
export function positionsLettres() {
  const f = formes().logo;
  const [, , vw, vh] = f.viewBox;
  return ORDRE.map((pi) => ({ x: (f.bb[pi].cx - vw / 2) / vh, y: (f.bb[pi].cy - vh / 2) / vh }));
}
export const ratioLogo = () => LOGO_KINDA.viewBox[2] / LOGO_KINDA.viewBox[3];

export function etoile(ctx, cx, cy, h, couleur, rot = 0) {
  const f = formes().etoile;
  const [, , vw, vh] = f.viewBox;
  const k = h / vh;
  ctx.save();
  ctx.translate(cx, cy);
  if (rot) ctx.rotate(rot);
  ctx.scale(k, k);
  ctx.translate(-vw / 2, -vh / 2);
  ctx.fillStyle = couleur;
  f.p2d.forEach((p) => ctx.fill(p));
  ctx.restore();
}

// Petite étincelle en croix (4 branches), taille en pixels.
export function eclat(ctx, x, y, r, couleur) {
  ctx.fillStyle = couleur;
  x = Math.round(x); y = Math.round(y); r = Math.round(r);
  ctx.fillRect(x, y - r, 1, r * 2 + 1);
  ctx.fillRect(x - r, y, r * 2 + 1, 1);
}
export function point(ctx, x, y, couleur, r = 1) {
  ctx.fillStyle = couleur;
  ctx.fillRect(Math.round(x), Math.round(y), r, r);
}

// Texte « afficheur » : police pixel 5 x 7 (align : 'gauche' | 'centre' | 'droite').
export const largeurPixel = (t, s = 1) => lp(t, s);
export const textePixel = (ctx, t, x, y, couleur, s = 1, align = 'gauche') => tp(ctx, t, x, y, couleur, s, align);

// ---- Pixels ----
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
export const bayer = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
