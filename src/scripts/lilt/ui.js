// Repris de kinda-mini-motion/src/ui.js et src/lib/kit.js (Théo) pour le site KINDA (WEB-030).
// Seulement ce que la version N3 utilise ; rien ne touche au DOM (le moteur tourne dans un Worker).
// Briques de dessin dans la matrice (1 unité = 1 LED).
import { textePixel, largeur } from './police-pixel.js';
import { BOUTONS } from './etat.js';

// Primitives du fichier Figma « Kinda » (Brandboard, palette 10:58) : la palette du plugin.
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
export { largeur };
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const E = {
  out: (t) => 1 - (1 - t) ** 3,
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  back: (t) => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2,
};
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
export const bayer = (x, y) => BAY[(y & 3) * 4 + (x & 3)];

// Rampe de lumière de la marque : du fond nuit au rose pâle.
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const FOND = '#0b0306';
const PALIERS = [FOND, '#2A0A1B', '#3A0F26', '#7A2350', '#D6438B', '#FD8BC3', '#FFF7FA'].map(hex);
const RAMPE = new Uint8ClampedArray(256 * 3);
for (let i = 0; i < 256; i++) {
  const f = (i / 255) * (PALIERS.length - 1), k = Math.min(PALIERS.length - 2, Math.floor(f)), u = f - k;
  for (let c = 0; c < 3; c++) RAMPE[i * 3 + c] = PALIERS[k][c] + (PALIERS[k + 1][c] - PALIERS[k][c]) * u;
}
// Seconde rampe, violette, pour les valeurs négatives (Character sous 0) : même luminosité, autre teinte.
const PALIERS_NEG = [FOND, '#1A0A2B', '#26113D', '#4A2A7A', '#7D5BD6', '#B9A3FF', '#F3EFFF'].map(hex);
const RAMPE_NEG = new Uint8ClampedArray(256 * 3);
for (let i = 0; i < 256; i++) {
  const f = (i / 255) * (PALIERS_NEG.length - 1), k = Math.min(PALIERS_NEG.length - 2, Math.floor(f)), u = f - k;
  for (let c = 0; c < 3; c++) RAMPE_NEG[i * 3 + c] = PALIERS_NEG[k][c] + (PALIERS_NEG[k + 1][c] - PALIERS_NEG[k][c]) * u;
}
// Comme ecrire(), mais mélangé vers la rampe violette selon m (0 = rose, 1 = violet).
export function ecrireMelange(img, x, y, v, m) {
  const i = (y * img.width + x) * 4, k = (clamp(v) * 255) | 0, a = 1 - m;
  img.data[i] = RAMPE[k * 3] * a + RAMPE_NEG[k * 3] * m;
  img.data[i + 1] = RAMPE[k * 3 + 1] * a + RAMPE_NEG[k * 3 + 1] * m;
  img.data[i + 2] = RAMPE[k * 3 + 2] * a + RAMPE_NEG[k * 3 + 2] * m;
  img.data[i + 3] = 255;
}
// Écrit une intensité 0..1 dans l'image (champ de fond calculé pixel par pixel).
export function ecrire(img, x, y, v) {
  const i = (y * img.width + x) * 4, k = (clamp(v) * 255) | 0;
  img.data[i] = RAMPE[k * 3]; img.data[i + 1] = RAMPE[k * 3 + 1]; img.data[i + 2] = RAMPE[k * 3 + 2]; img.data[i + 3] = 255;
}

export function px(ctx, x, y, w, h, couleur, a = 1) {
  ctx.globalAlpha = a; ctx.fillStyle = couleur;
  ctx.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
  ctx.globalAlpha = 1;
}
export function texte(ctx, t, x, y, couleur, align = 'gauche', a = 1, s = 1) {
  ctx.globalAlpha = a; textePixel(ctx, t, x, y, couleur, s, align); ctx.globalAlpha = 1;
}
export function cadre(ctx, x, y, w, h, couleur, a = 1) {
  ctx.globalAlpha = a; ctx.fillStyle = couleur;
  ctx.fillRect(x + 1, y, w - 2, 1); ctx.fillRect(x + 1, y + h - 1, w - 2, 1);
  ctx.fillRect(x, y + 1, 1, h - 2); ctx.fillRect(x + w - 1, y + 1, 1, h - 2);
  ctx.globalAlpha = 1;
}

// État animé d'un bouton : valeur affichée qui glisse, chiffres qui changent.
export function creerAnim(e) {
  const a = {};
  for (const k in BOUTONS) a[k] = { av: e.v[k], cur: BOUTONS[k].fmt(e.v[k]), prev: '', t0: -9, pouls: 0 };
  return a;
}
// instant : mouvement réduit, la valeur affichée saute directement à la valeur réglée.
export function animerBoutons(anim, e, dt, t, instant = false) {
  for (const k in BOUTONS) {
    const b = BOUTONS[k], a = anim[k], v = e.v[k];
    a.av = instant ? v : a.av + (v - a.av) * clamp(dt * 16);
    const txt = b.fmt(v);
    if (txt !== a.cur) { a.prev = a.cur; a.cur = txt; a.t0 = t; a.pouls = 1; }
    a.pouls = Math.max(0, a.pouls - dt * 2.5);
  }
}
export const normal = (k, v) => (v - BOUTONS[k].min) / (BOUTONS[k].max - BOUTONS[k].min);

// Étincelle en croix (Gloss).
export function eclat(ctx, x, y, age, couleur = C.pale) {
  const L = age < 0.5 ? Math.round(age * 6) + 1 : Math.round((1 - age) * 6) + 1;
  px(ctx, x, y, 1, 1, couleur);
  for (let j = 1; j <= L; j++) {
    const a = 1 - j / (L + 1);
    px(ctx, x + j, y, 1, 1, couleur, a); px(ctx, x - j, y, 1, 1, couleur, a);
    px(ctx, x, y + j, 1, 1, couleur, a); px(ctx, x, y - j, 1, 1, couleur, a);
  }
}
