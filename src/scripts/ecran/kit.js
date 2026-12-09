// Copié de kinda-ecran/src/kit.js (Théo) pour le site KINDA (WEB-035, porté en entier en WEB-043).
// Ce qui change pour le site :
//  - rendu pixel seulement (mode.hd = false dans kinda-ecran) : les branches « motion » sont retirées ;
//  - un seul thème, « nuit » (rose sur prune), sous le nom P ; le texte sur le rose est prune (charte) ;
//  - les formes : le logo KINDA de ../lilt/logo-forme.js (le même tracé que kinda-ecran « logo-kinda »),
//    la licorne et l'étoile de ./formes.js (copie de kinda-ecran) ; pas de KINDA news ;
//  - les Path2D sont créés au premier dessin (dans le Worker comme dans la page) ;
//  - la police pixel est celle du site (../lilt/police-pixel.js, la même avec les accents français) ;
//  - Archivo Narrow vient du site (self-hosted, chargée par le Worker : worker.js), jamais de Google Fonts.
// Rien ne touche au DOM : tout tourne dans un Worker.
import { LOGO_KINDA } from '../lilt/logo-forme.js';
import { FORMES } from './formes.js';
import { textePixel as tpPixel, largeur as lpPixel } from '../lilt/police-pixel.js';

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
// Thème « nuit » de kinda-ecran : chaque scène ne lit que ces rôles, jamais une couleur en dur.
//   fond : couleur de fond de la scène ; logo : la marque ; accent : second plan vif ;
//   doux : traînées, poussière ; ombre : second plan sombre ; texte : texte d'info.
export const P = { nom: 'nuit', fond: '#160610', logo: C.rose, accent: C.profond, doux: C.doux, ombre: C.nuit, texte: C.pale, eclat: C.pale, surLogo: C.prune, surAccent: C.pale, joint: '#070104' };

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
// Progression 0..1 d'une fenêtre [a, b] dans le temps t.
export const fen = (t, a, b) => clamp((t - a) / (b - a));
// Bruit doux déterministe (somme de sinus) : pour faire « vivre » sans aléatoire.
export const vie = (t, k = 0) => Math.sin(t * 1.3 + k * 1.7) * 0.6 + Math.sin(t * 2.9 + k * 0.7) * 0.4;
export const hasard = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// ---- Formes de la charte ----
const bbox = (d) => {
  const n = d.match(/-?\d+\.?\d*/g).map(Number);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i + 1 < n.length; i += 2) {
    x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]);
    y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]);
  }
  return { x0, y0, x1, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
};
const prep = (f) => ({ ...f, p2d: f.paths.map((d) => new Path2D(d)), bb: f.paths.map(bbox) });
let F = null;
const formes = () => (F ??= { 'logo-kinda': prep(LOGO_KINDA), ...Object.fromEntries(Object.entries(FORMES).map(([k, v]) => [k, prep(v)])) });

// Lettres du logo, de gauche à droite (indices des tracés dans le SVG de la charte).
const ORDRE = [0, 4, 3, 2, 1, 5]; // K I N D A étoile
export const LETTRES = ['K', 'I', 'N', 'D', 'A', '★'];
const SOL = 141; // ligne de base des lettres (bas du K)

// Dessine le logo KINDA centré en (cx, cy), haut de h pixels.
// lettre(i, nom) peut renvoyer, pour chaque lettre : dx, dy (en pixels écran), rot (radians),
// sx, sy (échelle), a (opacité), couleur, pivot ('centre' | 'sol'), cache (bool).
export function logo(ctx, { cx, cy, h, couleur, lettre }) {
  const f = formes()['logo-kinda'];
  const [, , vw, vh] = f.viewBox;
  const k = h / vh;
  ORDRE.forEach((pi, i) => {
    const o = (lettre && lettre(i, LETTRES[i])) || {};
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
// Centre de chaque lettre, relatif au centre du logo, en fraction de la hauteur du logo.
export function positionsLettres() {
  const f = formes()['logo-kinda'];
  const [, , vw, vh] = f.viewBox;
  return ORDRE.map((pi) => ({ x: (f.bb[pi].cx - vw / 2) / vh, y: (f.bb[pi].cy - vh / 2) / vh }));
}
export const ratioLogo = () => LOGO_KINDA.viewBox[2] / LOGO_KINDA.viewBox[3];

// Forme simple : 'etoile', 'licorne-pleine', 'licorne-contour', centrée, haute de h.
export function forme(ctx, nom, { cx, cy, h, rot = 0, sx = 1, sy = 1, couleur, a = 1, miroir = false }) {
  const f = formes()[nom];
  const [, , vw, vh] = f.viewBox;
  const k = h / vh;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.translate(cx, cy);
  if (rot) ctx.rotate(rot);
  ctx.scale(k * sx * (miroir ? -1 : 1), k * sy);
  ctx.translate(-vw / 2, -vh / 2);
  ctx.fillStyle = couleur;
  f.p2d.forEach((p) => ctx.fill(p));
  ctx.restore();
}
export const etoile = (ctx, cx, cy, h, couleur, rot = 0, a = 1) => forme(ctx, 'etoile', { cx, cy, h, rot, couleur, a });

// Petite étincelle en croix (4 branches), taille en pixels.
export function eclat(ctx, x, y, r, couleur) {
  ctx.fillStyle = couleur;
  x = Math.round(x); y = Math.round(y); r = Math.round(r);
  ctx.fillRect(x, y - r, 1, r * 2 + 1);
  ctx.fillRect(x - r, y, r * 2 + 1, 1);
}
// Un point : pixel plein.
export function point(ctx, x, y, couleur, r = 1) {
  ctx.fillStyle = couleur;
  ctx.fillRect(Math.round(x), Math.round(y), r, r);
}

// Texte « afficheur » : police pixel 5 x 7 (align : 'gauche' | 'centre' | 'droite').
export const largeurPixel = (t, s = 1) => lpPixel(t, s);
export const textePixel = (ctx, t, x, y, couleur, s = 1, align = 'gauche') => tpPixel(ctx, t, x, y, couleur, s, align);

// ---- Texte de marque (Archivo Narrow, substitut d'Arial Narrow dans Figma) ----
export function texte(ctx, t, x, y, { px = 12, graisse = 600, couleur, align = 'left', base = 'alphabetic', espace = 0 } = {}) {
  ctx.font = `${graisse} ${px}px "Archivo Narrow", "Arial Narrow", sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = base;
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${espace}px`;
  ctx.fillStyle = couleur;
  ctx.fillText(t, x, y);
  const w = ctx.measureText(t).width;
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  return w;
}
export function mesure(ctx, t, px = 12, graisse = 600) {
  ctx.font = `${graisse} ${px}px "Archivo Narrow", "Arial Narrow", sans-serif`;
  return ctx.measureText(t).width;
}
// Coupe un texte en lignes de largeur max (Archivo Narrow).
export function couper(ctx, t, max, px = 12, graisse = 600) {
  const mots = String(t).split(/\s+/);
  const lignes = [];
  let l = '';
  for (const m of mots) {
    const essai = l ? `${l} ${m}` : m;
    if (l && mesure(ctx, essai, px, graisse) > max) { lignes.push(l); l = m; } else l = essai;
  }
  if (l) lignes.push(l);
  return lignes;
}

// Étiquette (composant « Élément / Étiquette ») : pilule pleine avec texte.
export function etiquette(ctx, t, x, y, { px = 7, fond, couleur, align = 'left' } = {}) {
  const w = Math.ceil(mesure(ctx, t, px, 700)) + px;
  const h = Math.ceil(px * 1.45);
  const x0 = Math.round(align === 'center' ? x - w / 2 : align === 'right' ? x - w : x);
  ctx.fillStyle = fond;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x0, Math.round(y), w, h, h / 2); else ctx.rect(x0, Math.round(y), w, h);
  ctx.fill();
  texte(ctx, t, x0 + w / 2, Math.round(y) + h / 2 + 0.5, { px, graisse: 700, couleur, align: 'center', base: 'middle' });
  return { w, h };
}
// Surlignage (composant « Texte / Surlignage ») : bande de couleur derrière le texte.
export function surligne(ctx, t, x, y, { px = 12, fond, couleur, graisse = 600, progres = 1 } = {}) {
  const w = mesure(ctx, t, px, graisse);
  const pad = Math.ceil(px * 0.18);
  ctx.fillStyle = fond;
  ctx.fillRect(Math.round(x - pad), Math.round(y - px * 0.92), Math.ceil((w + pad * 2) * progres), Math.ceil(px * 1.12));
  if (progres > 0.15) texte(ctx, t, x, y, { px, graisse, couleur });
  return w;
}

// ---- Pixels ----
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
export const bayer = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
export const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
