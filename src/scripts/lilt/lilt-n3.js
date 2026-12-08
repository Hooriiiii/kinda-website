// Repris de kinda-mini-motion/src/versions/v2-n3.js (Théo) pour le site KINDA (WEB-030) : la maquette
// approuvée de Mini Lilt (Organique · N3). Retiré pour le site : la vue compacte et son lien COMPACT
// (plugin D-058), la lecture du DOM (le dessin tourne dans un Worker), le calme au repos (plugin D-060 :
// le mouvement d'ambiance tourne aussi au repos). Ajouté : la légende de la démo en bas à gauche (à la
// place de COMPACT), la lampe du pointeur dans le fond, le nom Lilt dessiné depuis une image prête.
// Le reste (gouttes, anneau de Pitch, Texture et particules du Gloss, Stutter et ses pas) est inchangé.
//
// Version Organique · N3 : le moteur et le style de la V2 organique (matrice de LED, gouttes de
// lumière qui grossissent avec leur valeur et respirent avec la voix), avec l'organisation de la
// maquette Figma « Organique · organisation N3 (760 × 524) » :
//   en-tête (logo, mode, tempo) ; VOICE (grosse goutte Pitch entourée de ses 13 demi-tons,
//   Character et Wide à côté) ; TEXTURE (Gloss et sa saturation, Halo et sa lueur) ;
//   STUTTER (Amount, motif, Every, Rate, Order, 16 pas flottants, Reset, légende) ; pied (Mode, état).
import { C, E, px, texte, cadre, clamp, bayer, ecrire, ecrireMelange, normal, largeur } from './ui.js';
import { logoVivant } from './composants.js';
import { particules } from './particules.js';
import { BOUTONS, ORDRE_BOUTONS, NOMS_MOTIFS, RATES, SATURATIONS, MODES, EVERY } from './etat.js';
import { W, H, POLICE_LILT } from './constantes.js';

export { W, H };
const K = 760 / W; // un peu plus haut que la maquette : le Stutter respire
const n = (v) => Math.round(v / K); // coordonnée de la maquette → matrice
// D-053 (passe d'espacement) : environ 16 LED de chaque bord, les sections 10 LED plus bas qu'avant.
const GAUCHE = 17, COL_G = 64, LIGNE_TITRES = 64, LIGNE_GOUTTES = 129, LIGNE_NOMS = 176, COL_S = GAUCHE + 9, LIGNE_PAS = 280;
const DROITE = W - GAUCHE;
const L_PATTERN = 74, L_RATE = 38, GAP_EVERY = 8, GAP_ORDER = 14;
const L_EVERY = ['1', '2', '4', '8'].reduce((a, t) => a + largeur(t), 0) + GAP_EVERY * 3;
const L_ORDER = largeur('BEFORE HALO') + GAP_ORDER + largeur('AFTER HALO');
const ECART = (DROITE - COL_S - L_PATTERN - L_EVERY - L_RATE - L_ORDER) / 3;
const COL_M = Math.round(COL_S + L_PATTERN + ECART), COL_RATE = Math.round(COL_M + L_EVERY + ECART), COL_ORDER = DROITE - L_ORDER;
const ECART_TEXTURE = (DROITE - 100 - L_PATTERN - L_EVERY - L_RATE - L_ORDER) / 3;
const X_TEXTURE = Math.round(100 + L_PATTERN + ECART_TEXTURE) + L_EVERY + Math.round(ECART_TEXTURE);
const Y_STUTTER = 210, Y_NOMS_S = Y_STUTTER + 22, Y_REGLAGES = Y_NOMS_S + 14, Y_LEGENDE = LIGNE_PAS + 28, Y_PIED = 330;
// D-051 : stutter éteint au clic = la fenêtre se réduit sous le titre, le pied (NOW / MODE) juste dessous.
const Y_PIED_PLIE = 236;
export const H_PLIE = 258;
// Chaque goutte : centre, rayon de base r0, croissance r1 (comme la V2 : la taille est la valeur).
export const GOUTTES = [
  { k: 'pitch', x: COL_G, y: LIGNE_GOUTTES, r0: n(30), r1: n(26), rMax: 40, bande: 1 },
  { k: 'character', x: 146, y: 102, r0: 13, r1: 7, rMax: 21, bande: 5 },
  { k: 'wide', x: 146, y: 154, r0: 13, r1: 7, rMax: 21, bande: 8 },
  { k: 'gloss', x: 296, y: LIGNE_GOUTTES, r0: n(22), r1: n(24), rMax: 32, bande: 10 },
  { k: 'halo', x: 396, y: LIGNE_GOUTTES, r0: n(22), r1: n(24), rMax: 30, bande: 2 },
].map((g, i) => ({ ...g, i, cx: g.x, cy: g.y, r: 8, vx: 0, vy: 0 }));
const G = Object.fromEntries(GOUTTES.map((g) => [g.k, g]));
const RING = n(82);
const MINI = 'M-6.86646e-05 34.3594V9.46875H3.09368V12.9609C3.78118 11.6641 4.66399 10.6641 5.74212 9.96094C6.82024 9.25781 7.99993 8.90625 9.28118 8.90625C10.7187 8.90625 11.9296 9.28125 12.914 10.0312C13.914 10.7656 14.6249 11.8438 15.0468 13.2656C15.8593 11.8125 16.789 10.7266 17.8359 10.0078C18.8984 9.27344 20.0702 8.90625 21.3515 8.90625C23.3046 8.90625 24.8437 9.57031 25.9687 10.8984C27.0937 12.2266 27.6562 14.3516 27.6562 17.2734V34.3594H24.2109V18.6797C24.2109 16.8984 24.0781 15.6406 23.8124 14.9062C23.5624 14.1562 23.1484 13.5781 22.5702 13.1719C21.9921 12.7656 21.3437 12.5625 20.6249 12.5625C19.1406 12.5625 17.9296 13.1562 16.9921 14.3438C16.0546 15.5156 15.5859 17.3672 15.5859 19.8984V34.3594H12.1171V18.1875C12.1171 16.125 11.7968 14.6719 11.1562 13.8281C10.5312 12.9844 9.66399 12.5625 8.55462 12.5625C6.97649 12.5625 5.72649 13.2031 4.80462 14.4844C3.89837 15.75 3.44524 18.0703 3.44524 21.4453V34.3594H-6.86646e-05ZM29.8856 4.85156V0H33.3309V4.85156H29.8856ZM29.8856 34.3594V9.46875H33.3309V34.3594H29.8856ZM35.7712 34.3594V9.46875H38.8884V13.0078C39.6384 11.6328 40.5524 10.6094 41.6306 9.9375C42.7243 9.25 43.9743 8.90625 45.3806 8.90625C46.4743 8.90625 47.4821 9.125 48.404 9.5625C49.3415 9.98438 50.0915 10.5469 50.654 11.25C51.2321 11.9375 51.6618 12.8359 51.9431 13.9453C52.2243 15.0547 52.3649 16.7578 52.3649 19.0547V34.3594H48.8962V19.2188C48.8962 17.3906 48.7399 16.0547 48.4274 15.2109C48.1149 14.3672 47.6227 13.7188 46.9509 13.2656C46.2946 12.7969 45.529 12.5625 44.654 12.5625C42.9977 12.5625 41.6774 13.1797 40.6931 14.4141C39.7087 15.6484 39.2165 17.7656 39.2165 20.7656V34.3594H35.7712ZM54.7818 4.85156V0H58.2271V4.85156H54.7818ZM54.7818 34.3594V9.46875H58.2271V34.3594H54.7818Z';
let MINI_P = null;
const PAS = { x: COL_S, y: LIGNE_PAS, w: DROITE - largeur('RESET') - 16 - COL_S };
const INDICE = '#9A6E84'; // repères discrets, un peu plus clairs que le mauve pour rester lisibles en LED

// Lumière diffuse très légère derrière chaque zone (pas de cadre), calculée une fois.
const AMBIANCE = new Float32Array(W * H);
for (const [cx, cy, rx, ry] of [[n(150), n(200), n(120), n(100)], [n(570), n(190), n(150), n(80)], [n(100), n(415), n(80), n(60)]]) {
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
    AMBIANCE[y * W + x] += 0.035 * Math.exp(-d * 1.5);
  }
}
// Site : la trame de Bayer de chaque LED, calculée une fois (même valeur que bayer(x, y)).
const TRAME = new Float32Array(W * H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) TRAME[y * W + x] = (bayer(x, y) - 0.5) * 0.05;
const SX = new Float32Array(W), CX = new Float32Array(W), SA = new Float32Array(H), CA = new Float32Array(H), SB = new Float32Array(H);

// Rayon de la valeur seule (sert aussi de zone cliquable, qui ne bouge donc pas avec le son).
function rayonValeur(env, g) {
  const v = g.k === 'pitch' ? Math.abs(env.anim[g.k].av) / 12 : BOUTONS[g.k].bipolaire ? Math.abs(env.anim[g.k].av) / 7 : normal(g.k, env.anim[g.k].av);
  return Math.min(g.rMax, g.r0 + v * g.r1);
}
// Rayon affiché : la valeur, plus la respiration et la bande de la voix, plafonné.
function rayon(env, g) {
  const b = (env.s.bandesSortie[g.bande] ?? 0) * env.reaction, dt = env.dt;
  g.bl = (g.bl ?? 0) + (b - (g.bl ?? 0)) * clamp(dt / (b > (g.bl ?? 0) ? 0.03 : 0.25));
  const r = g.rv * (1 + g.bl * 0.06 + Math.sin(env.t * 1.3 + g.i * 2) * 0.035 * env.amb);
  return Math.min(r, g.rMax);
}

// Les gouttes dérivent un peu, suivent la main pendant un réglage, et reviennent en ressort.
function bouger(env) {
  const { t, dt } = env;
  for (const g of GOUTTES) {
    let tx = g.x + Math.sin(t * 0.4 + g.i * 1.7) * 2 * env.amb, ty = g.y + Math.cos(t * 0.33 + g.i) * 2 * env.amb;
    if (env.glisse?.cle === g.k) {
      if (g.k !== 'character' && g.k !== 'wide') tx += clamp((env.glisse.x - g.x) * 0.3, -3, 3);
      ty += clamp((env.glisse.y - env.glisse.y0) * 0.12, -3, 3);
    }
    if (env.instant) { g.cx = tx; g.cy = ty; g.vx = g.vy = 0; }
    else {
      g.vx = (g.vx + (tx - g.cx) * dt * 60) * Math.exp(-dt * 15); g.vy = (g.vy + (ty - g.cy) * dt * 60) * Math.exp(-dt * 15);
      g.cx += g.vx * dt; g.cy += g.vy * dt;
    }
    g.rv = rayonValeur(env, g);
    g.r = rayon(env, g) * E.out(clamp((((t - env.ouverture) * env.vitesseOuverture) / 1.1) * 1.6 - g.i * 0.1));
  }
}

function champ(env) {
  const { img, s, t } = env, vie = 0.5 + s.sortie * 1.2, amb = env.amb;
  const gc = G.character, neg = clamp(-env.anim.character.av / 0.4);
  const gpi = G.pitch, negP = clamp(-env.anim.pitch.av / 0.4);
  const gw = G.wide, ecart = 1 + (env.anim.wide.av / 100) * 6;
  // Site : le fond ondulant se calcule par colonnes et par rangées (sin(a + b) développé), même image.
  for (let x = 0; x < W; x++) { const a = x * 0.04 + t * 0.45; SX[x] = Math.sin(a); CX[x] = Math.cos(a); }
  for (let y = 0; y < H; y++) { const b = Math.sin(y * 0.035 + t * 0.3) * 2; SA[y] = Math.sin(b); CA[y] = Math.cos(b); SB[y] = Math.sin(y * 0.055 - t * 0.3); }
  const ondes = env.ondes.filter((q) => t - q.t0 <= 0.8);
  const lampe = env.lampe; // { x, y, f } : la lampe du pointeur (pointeur fin seulement)
  const gx = GOUTTES.map((g) => g.cx), gy = GOUTTES.map((g) => g.cy), gr2 = GOUTTES.map((g) => g.r * g.r);
  const iw = GOUTTES.indexOf(gw), ic = GOUTTES.indexOf(gc), ip = GOUTTES.indexOf(gpi);
  const rw2 = (gw.r * 0.8) ** 2;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let F = 0, Fv = 0;
    for (let j = 0; j < 5; j++) {
      let f;
      const dy = y - gy[j];
      if (j === iw) {
        const ax = x - (gx[j] - ecart), bx = x - (gx[j] + ecart);
        f = rw2 / (ax * ax + dy * dy + 1) + rw2 / (bx * bx + dy * dy + 1);
      } else { const dx = x - gx[j]; f = gr2[j] / (dx * dx + dy * dy + 1); }
      F += f; if (j === ic) Fv += f * neg; else if (j === ip) Fv += f * negP;
    }
    let v;
    if (F >= 1) v = 0.8 + Math.min(0.12, (F - 1) * 0.05);
    else if (F > 0.82) v = 0.97;
    else {
      const o = (SX[x] * CA[y] + CX[x] * SA[y]) * SB[y];
      v = 0.025 + (0.5 + 0.5 * (o * amb)) * 0.06 * vie + F ** 2 * 0.5 + AMBIANCE[y * W + x];
      for (const q of ondes) { const age = t - q.t0; const d = Math.hypot(x - q.x, y - q.y) - age * 110; if (d > -5 && d < 5) v += Math.exp(-(d * d) / 8) * Math.min(q.force, 0.7) * 0.11 * (1 - age / 0.8); }
      if (lampe) { const dx = x - lampe.x, dy = y - lampe.y; const d2 = dx * dx + dy * dy; if (d2 < 1300) v += 0.07 * lampe.f * Math.exp(-d2 / 162); }
      v += TRAME[y * W + x];
    }
    if (Fv > 0.05) ecrireMelange(img, x, y, v, clamp((Fv / F - 0.35) / 0.3));
    else ecrire(img, x, y, v);
  }
  env.ctx.putImageData(img, 0, 0);
}

// ---- petits éléments ----
const sur = (p, z) => p && p.x >= z.x && p.x <= z.x + z.w && p.y >= z.y && p.y <= z.y + z.h;
function lien(ctx, env, txt, x, y, clic, coul, align = 'gauche') {
  const w = largeur(txt), zx = align === 'centre' ? x - w / 2 : align === 'droite' ? x - w : x;
  const z = { x: zx - 1, y: y - 2, w: w + 2, h: 11, clic };
  texte(ctx, txt, x, y, sur(env.souris, z) ? C.pale : coul, align);
  env.zone(z); return z;
}
// « < X > » à largeur fixe : les flèches ne bougent pas quand le texte change.
function choix(ctx, env, txt, x, y, larg, moins, plus, align = 'gauche') {
  const x0 = Math.round(align === 'centre' ? x - larg / 2 : x);
  const z = { x: x0 - 1, y: y - 2, w: larg + 2, h: 11 };
  z.clic = (p = env.souris) => { if (p && p.x < z.x + z.w / 2) moins(); else plus(); };
  const vise = sur(env.souris, z), cote = vise && env.souris.x < z.x + z.w / 2 ? -1 : vise ? 1 : 0;
  texte(ctx, '<', x0, y, cote < 0 ? C.rose : C.pale); texte(ctx, '>', x0 + larg - largeur('>'), y, cote > 0 ? C.rose : C.pale);
  texte(ctx, txt, x0 + larg / 2 + 1, y, C.pale, 'centre');
  env.zone(z);
}
// Mots allumés : le choix actif en blanc avec un point dessous, les autres estompés.
function mots(ctx, env, x, y, items, choisi, choisir, gap) {
  let cx = x;
  items.forEach((it, i) => {
    const w = largeur(it), z = { x: cx - gap / 2, y: y - 3, w: w + gap, h: 14, clic: () => choisir(i) };
    const on = i === choisi, vise = sur(env.souris, z);
    texte(ctx, it, cx, y, on ? C.pale : vise ? C.doux : INDICE);
    if (on) px(ctx, Math.round(cx + w / 2) - 1, y + 10, 2, 2, C.rose);
    env.zone(z); cx += w + gap;
  });
}
function nomUnite(ctx, env, k, x, y, align = 'centre') {
  const b = BOUTONS[k], lw = largeur(b.label), uw = largeur(b.unite), tot = lw + 4 + uw;
  const x0 = Math.round(align === 'centre' ? x - tot / 2 : x), g = G[k];
  const chaud = env.glisse?.cle === k || sur(env.souris, { x: g.x - g.rv, y: g.y - g.rv, w: g.rv * 2, h: g.rv * 2 });
  texte(ctx, b.label, x0, y, chaud ? C.pale : C.doux); texte(ctx, b.unite, x0 + lw + 4, y, C.mauve);
}
function titre(ctx, nom, x, y) { px(ctx, x, y + 1, 4, 4, C.rose); px(ctx, x + 1, y, 2, 6, C.rose); px(ctx, x - 1, y + 2, 6, 2, C.rose); texte(ctx, nom, x + 9, y, C.rose); }

function gouttes(ctx, env) {
  const { e } = env;
  for (const g of GOUTTES) {
    const cx = Math.round(g.cx), cy = Math.round(g.cy);
    if (g.k === 'pitch') texte(ctx, BOUTONS.pitch.fmt(e.v.pitch), cx + 1, cy - 7, C.nuit, 'centre', 1, 2);
    else texte(ctx, env.anim[g.k].cur, cx + 1, cy - 3, C.nuit, 'centre');
    // focus au clavier seulement : un fin cercle autour de la goutte
    if (env.clavier && env.focus >= 0 && ORDRE_BOUTONS[env.focus] === g.k) {
      const R = g.r + 4; for (let a = 0; a < 6.28; a += 1 / R) px(ctx, Math.round(g.cx + Math.cos(a) * R), Math.round(g.cy + Math.sin(a) * R), 1, 1, C.pale, 0.8);
    }
    env.zone({ x: g.x - g.rv, y: g.y - g.rv, w: g.rv * 2, h: g.rv * 2, bouton: g.k });
  }
}

function voix(ctx, env) {
  const { e, t } = env, gp = G.pitch;
  titre(ctx, 'VOICE', GAUCHE, LIGNE_TITRES);
  // les 25 demi-tons de -12 à +12 (0 en haut), cliquables : ceux entre 0 et la valeur sont allumés
  for (let i = -12; i <= 12; i++) {
    const a = (i * 270 / 24) * Math.PI / 180, ici = Math.round(e.v.pitch) === i;
    const x = Math.round(gp.x + Math.sin(a) * RING), y = Math.round(gp.y - Math.cos(a) * RING);
    const allume = (i >= 0 && i <= e.v.pitch) || (i <= 0 && i >= e.v.pitch);
    if (ici) px(ctx, x - 2, y - 2, 4, 4, C.pale);
    else px(ctx, x, y, 2, 2, allume ? C.rose : C.mauve, allume ? 1 : 0.7);
    env.zone({ x: x - 5, y: y - 5, w: 11, h: 11, clic: () => { e.regler('pitch', i); env.lache = { cle: 'pitch', t }; } });
  }
  texte(ctx, '-12', gp.x - 30, LIGNE_NOMS, INDICE, 'droite'); texte(ctx, '+12', gp.x + 29, LIGNE_NOMS, INDICE);
  const gpc = env.glisse?.cle === 'pitch' || sur(env.souris, { x: gp.x - gp.rv, y: gp.y - gp.rv, w: gp.rv * 2, h: gp.rv * 2 });
  texte(ctx, 'PITCH', gp.x + 1, LIGNE_NOMS, gpc ? C.pale : C.doux, 'centre');
  texte(ctx, BOUTONS.pitch.unite, gp.x + 1, LIGNE_NOMS + 10, C.mauve, 'centre');
  for (const k of ['character', 'wide']) nomUnite(ctx, env, k, G[k].x + G[k].rMax + 5, G[k].y - 3, 'gauche');
}

function texture(ctx, env) {
  const { e, s } = env, vivant = env.joue && s.source !== 'muet', gg = G.gloss, gh = G.halo;
  titre(ctx, 'TEXTURE', X_TEXTURE - 9, LIGNE_TITRES);
  // l'anneau du Halo ne s'allume que quand la réverbération sonne (rien au repos)
  const h = e.v.halo / 100, lueur = vivant ? clamp(s.queue * h * 1.7 * (e.ordre === 1 ? s.porte : 1)) : 0;
  const R0 = gh.r + 3, R = R0 + 3 + 7 * lueur;
  if (lueur > 0.01) for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
    const d = Math.hypot(dx, dy); if (d < R0 || d > R) continue;
    const it = lueur * (1 - (d - R0) / (R - R0));
    const x = Math.round(gh.cx + dx), y = Math.round(gh.cy + dy);
    if (it > bayer(x, y)) px(ctx, x, y, 1, 1, it > 0.5 ? C.rose : C.profond, 0.8);
  }
  nomUnite(ctx, env, 'gloss', gg.x + 1, LIGNE_NOMS); nomUnite(ctx, env, 'halo', gh.x + 1, LIGNE_NOMS);
  // particules du Gloss : leur forme dépend de la saturation choisie
  particules(ctx, env, gg, SATURATIONS[e.sat].toUpperCase(), LIGNE_TITRES + 9);
  choix(ctx, env, SATURATIONS[e.sat].toUpperCase(), gg.x + 1, LIGNE_NOMS + 10, 74, () => { e.sat = (e.sat + 9) % 10; }, () => { e.sat = (e.sat + 1) % 10; }, 'centre');
}

// La rangée des pas = le motif, tel que le vrai Stutter le joue (16 pas par mesure, 32 pour Build).
//   point = passe, cadre = coupe, carré rayé = répète (plus il y a de traits, plus la tranche
//   rejouée est courte : 1/4, 1/8, 1/16, 1/32).
const choixPas = { i: -1 };
const TYPES_PAS = ['.', 'x', 'r'];
const TRAITS = { q: 1, e: 2, a: 3, b: 4, t: 3 };
function dessinerForme(ctx, k, x, y, coul, a = 1, petit = false, traits = 1) {
  const c = petit ? 3 : 4;
  if (k === '.') px(ctx, x, y, 2, 2, coul, a);
  if (k === 'x') cadre(ctx, x - c, y - c, c * 2 + 1, c * 2 + 1, coul, a);
  if (k === 'r') {
    const h = c * 2 - 1;
    if (traits <= 1) px(ctx, x - c + 1, y - c + 1, h, h, coul, a);
    else for (let j = 0; j < traits; j++) px(ctx, x - c + 1, y - c + 1 + Math.round((j * h) / traits), h, Math.max(1, Math.floor(h / traits) - 1 + (j === traits - 1 ? 1 : 0)), coul, a);
  }
}
function selecteurPas(ctx, env, cx, cy, i) {
  const { e } = env, types = i === 0 ? ['.', 'x'] : TYPES_PAS, w = types.length * 11 + 3, y = cy - 20;
  const boite = { x: cx - w / 2 - 1, y: y - 8, w: w + 2, h: 34 };
  px(ctx, Math.round(cx - w / 2), y - 7, w, 15, '#12040C', 0.92); cadre(ctx, Math.round(cx - w / 2), y - 7, w, 15, C.profond);
  types.forEach((k, j) => {
    const x = Math.round(cx - w / 2 + 7 + j * 11), z = { x: x - 5, y: y - 6, w: 11, h: 13, clic: () => e.definirPas(i, k) };
    const on = e.pas[i] === k, vise = sur(env.souris, z);
    if (on) px(ctx, x - 5, y + 6, 11, 1, C.rose);
    dessinerForme(ctx, k, k === '.' ? x - 1 : x, k === '.' ? y - 1 : y, on || vise ? C.pale : C.mauve);
    env.zone(z);
  });
  return boite;
}

function pas(ctx, env) {
  const { e, s, t } = env, S = e.nombrePas(), pw = PAS.w / S, petit = S > 16;
  const surCetteMesure = !e.parMesure() || s.offCourant === e.sel;
  const enJeu = env.joue && s.stutterSurMesure && surCetteMesure;
  const repos = enJeu ? 1 : 0.5;
  for (let i = 0; i < S; i++) {
    const cx = Math.round(PAS.x + i * pw + pw / 2), cy = PAS.y;
    const k = e.pas[i], actif = e.actif(i), ici = env.joue && surCetteMesure && s.pas === i, joue = ici && enJeu && actif;
    const tombe = clamp((t - e.motifT0 - i * (0.4 / S)) / 0.18), y = cy + Math.round((1 - tombe) * -6);
    if (ici && enJeu) for (let yy = -6; yy <= 6; yy++) for (let xx = -6; xx <= 6; xx++) { const d = Math.hypot(xx, yy) / 6; if (d < 1 && (1 - d) * 0.8 > bayer(cx + xx, cy + yy)) px(ctx, cx + xx, y + yy, 1, 1, C.profond, 0.7); }
    if (ici && !enJeu) px(ctx, cx - 3, y + 7, 7, 1, C.mauve);
    const a = (actif ? 1 : 0.4) * repos, coul = joue ? C.pale : actif ? C.rose : C.mauve;
    if (k === '.') px(ctx, cx, y, 2, 2, ici ? C.pale : C.mauve, ici ? 1 : 0.6 * repos);
    // le pas joué s'allume franchement, sans clignoter (rien ne flashe à plus de 3 fois par seconde)
    else if (k === 'x') dessinerForme(ctx, 'x', cx, y, coul, joue ? 1 : a, petit);
    else dessinerForme(ctx, 'r', cx, y, coul, joue ? 1 : a, petit, TRAITS[e.genres[i]] ?? 3);
    if (e.edite(i)) px(ctx, cx, y + (petit ? 6 : 7), 1, 1, C.pale, 0.8 * repos);
    const z = { x: cx - pw / 2, y: cy - 8, w: pw, h: 16, clic: () => e.basculerPas(i), clicDroit: () => e.definirPas(i, '.') };
    if (sur(env.souris, z) && !env.tactile) choixPas.i = i;
    env.zone(z);
  }
  if (choixPas.i >= S) choixPas.i = -1;
  // le sélecteur reste ouvert tant que la souris est sur le pas ou sur lui
  if (choixPas.i >= 0) {
    const cx = Math.round(PAS.x + choixPas.i * pw + pw / 2);
    const boite = selecteurPas(ctx, env, cx, PAS.y, choixPas.i);
    if (!sur(env.souris, boite) && !sur(env.souris, { x: cx - pw / 2, y: PAS.y - 8, w: pw, h: 16 })) choixPas.i = -1;
  }
  // Sous les pas : les temps de la mesure écrite (1 2 3 4 ; Build en a deux : 1 2 3 4 | 1 2 3 4).
  const temps = env.joue && surCetteMesure && s.pas >= 0 ? Math.floor(s.pas / 4) : -1;
  for (let j = 0; j < S / 4; j++) {
    const x0 = Math.round(PAS.x + j * pw * 4);
    px(ctx, x0 + 1, PAS.y + 11, Math.round(pw * 4) - 3, 1, temps === j ? C.prune : '#2E0E21');
    if (j % 4 === 0 && j > 0) px(ctx, x0 - 1, PAS.y - 6, 1, 20, C.prune);
    texte(ctx, String((j % 4) + 1), x0 + 1, PAS.y + 15, temps === j ? C.doux : C.mauve);
  }
}

// « BARS » : les mesures de la période EVERY, une case chacune ; la mesure en cours s'allume.
function cycleMesures(ctx, env, x, y) {
  const { e, s, t } = env, N = EVERY[e.every], parMesure = e.parMesure();
  const jouees = Math.max(1, s.mesuresJouees || 1);
  for (let j = 0; j < N; j++) {
    const xj = x + j * 8, off = j, ici = env.joue && s.mesure === j;
    if (parMesure) {
      const plein = e.aDuContenu(off), choisie = off === e.sel, z = { x: xj - 2, y: y - 3, w: 8, h: 9, clic: () => e.choisirMesure(off, t) };
      const vise = sur(env.souris, z);
      if (choisie || vise) cadre(ctx, xj - 2, y - 2, 7, 7, choisie ? C.pale : C.doux, choisie ? 1 : 0.6);
      px(ctx, xj, y, 3, 3, ici ? C.pale : plein ? C.rose : C.mauve, ici ? 1 : plein ? 0.9 : 0.5);
      env.zone(z);
    } else {
      const jouee = j >= N - jouees;
      if (jouee) cadre(ctx, xj - 1, y - 1, 5, 5, C.rose, ici && s.stutterSurMesure ? 1 : 0.7);
      px(ctx, xj, y, 3, 3, ici ? C.pale : jouee ? C.rose : C.mauve, ici ? 1 : 0.6);
    }
  }
  if (parMesure && N > 1) texte(ctx, `EDIT BAR ${e.sel + 1}`, x + N * 8 + 6, y - 2, C.doux);
}

function stutter(ctx, env) {
  const { e, t } = env, yt = Y_STUTTER, ya = Y_NOMS_S, yb = Y_REGLAGES;
  interrupteur(ctx, env, GAUCHE, yt);
  // Repli (D-049) : éteint, la section se replie sur son titre ; allumé, elle se déplie du haut vers le bas.
  if (env.pli < 0.01) return;
  ctx.save(); ctx.beginPath(); ctx.rect(0, yt + 10, W, (Y_PIED - 6 - yt - 10) * env.pliE); ctx.clip();
  texte(ctx, 'PATTERN', COL_S, ya, C.doux); texte(ctx, 'EVERY', COL_M, ya, C.doux); texte(ctx, 'RATE', COL_RATE, ya, C.doux); texte(ctx, 'ORDER', COL_ORDER, ya, C.doux);
  choix(ctx, env, NOMS_MOTIFS[e.motif], COL_S, yb, L_PATTERN, () => e.choisirMotif(-1, t), () => e.choisirMotif(1, t));
  mots(ctx, env, COL_M, yb, EVERY.map(String), e.every, (i) => { e.every = i; e.reglerTemps(); }, GAP_EVERY);
  choix(ctx, env, RATES[e.rate], COL_RATE, yb, L_RATE, () => { e.rate = (e.rate + RATES.length - 1) % RATES.length; e.reglerTemps(); }, () => { e.rate = (e.rate + 1) % RATES.length; e.reglerTemps(); });
  mots(ctx, env, COL_ORDER, yb, ['BEFORE HALO', 'AFTER HALO'], e.ordre, (i) => { e.ordre = i; }, GAP_ORDER);
  pas(ctx, env);
  lien(ctx, env, 'RESET', DROITE, PAS.y - 3, () => e.reinitialiserMotif(t), e.modifie ? C.rose : INDICE, 'droite');
  const ly = Y_LEGENDE;
  texte(ctx, 'BARS', COL_S, ly, INDICE);
  cycleMesures(ctx, env, COL_S + largeur('BARS') + 6, ly + 2);
  let x = DROITE - largeur('REPEAT'); texte(ctx, 'REPEAT', x, ly, INDICE); px(ctx, x - 9, ly + 1, 5, 5, C.rose);
  x -= 9 + 10 + largeur('CUT'); texte(ctx, 'CUT', x, ly, INDICE); cadre(ctx, x - 9, ly + 1, 5, 5, C.rose);
  x -= 9 + 10 + largeur('PASS'); texte(ctx, 'PASS', x, ly, INDICE); px(ctx, x - 6, ly + 3, 2, 2, C.mauve);
  ctx.restore();
}

// Le titre STUTTER est l'interrupteur : un clic l'allume ou l'éteint.
function interrupteur(ctx, env, x0, y) {
  const { e } = env, on = e.stutterOn, xs = x0 + 9 + largeur('STUTTER') + 8;
  const mot = on ? 'ON' : 'OFF';
  const z = { x: x0 - 2, y: y - 3, w: xs + 19 + largeur(mot) - x0 + 2, h: 12, clic: () => { e.stutterOn = !e.stutterOn; } };
  const survol = sur(env.souris, z);
  const coul = on ? C.rose : INDICE, fort = survol ? (on ? C.pale : C.doux) : coul;
  px(ctx, x0, y + 1, 4, 4, coul); px(ctx, x0 + 1, y, 2, 6, coul); px(ctx, x0 - 1, y + 2, 6, 2, coul);
  texte(ctx, 'STUTTER', x0 + 9, y, fort);
  const g = env.bille ?? 0;
  cadre(ctx, xs, y - 1, 13, 8, coul);
  px(ctx, xs + 2 + Math.round(g * 5), y + 1, 4, 4, coul);
  texte(ctx, mot, xs + 19, y, fort);
  env.zone(z);
}

// Pose d'une lettre de plus du logo (même calcul que logoVivant) : chute d'entrée, puis rebond doux.
function poseLettre(env, i, h) {
  const { t } = env, age = (t - env.ouverture) * env.vitesseOuverture, d = env.amb, T = env.phaseDanse ?? 0;
  const u = clamp((age - 0.15 - i * 0.09) / 0.55);
  if (u <= 0) return null;
  const chute = (1 - E.out(u)) * -h * 1.4, ph = T * 2.2 - i * 0.65;
  const j = Math.sin(ph + 1.2) * 0.05 * d;
  return { dx: 0, dy: chute + Math.sin(ph) * h * 0.04 * d, rot: Math.sin(T * 1.6 - i * 0.5) * 0.05 * d, sx: 1 - j * 0.7, sy: 1 + j };
}

function cadreHautBas(ctx, env) {
  const { e, t } = env, vivant = env.joue;
  // En-tête centré (D-048) : le logo KINDA avec son « mini » de côté, et le nom « Lilt » en blanc sous KINDA.
  const hl = 24, cx = W / 2, cy = n(26) + hl / 2, lw = logoVivant(ctx, env, cx, cy, hl, { danse: env.amb, voix: 0, rebond: env.rebond }).w, k = hl / 116;
  const gauche = cx - lw / 2, haut = cy - hl / 2;
  const pm = poseLettre(env, 6, hl), pl = poseLettre(env, 7, hl);
  if (pm) {
    MINI_P ??= new Path2D(MINI);
    ctx.save(); ctx.translate(gauche + (251.781 + 29.11) * k + pm.dx, haut + (23.641 + 34.36) * k + pm.dy);
    ctx.rotate(pm.rot); ctx.scale(k * pm.sx, k * pm.sy); ctx.translate(-29.11, -34.36);
    ctx.fillStyle = C.rose; ctx.fill(MINI_P); ctx.restore();
  }
  if (pl) {
    // D-053 : Lilt en police 14, 3 LED sous le logo, trait épaissi de 0,6 LED.
    const base = haut + hl + 3 + 0.62383 * POLICE_LILT;
    ctx.save(); ctx.translate(gauche + 146 * (lw / 256) + pl.dx, base + pl.dy); ctx.rotate(pl.rot); ctx.scale(pl.sx, pl.sy);
    const im = env.lilt; // image préparée par la page (Archivo Narrow auto-hébergée), base au point (ox, oy)
    if (im) ctx.drawImage(im.image, -im.ox, -im.oy, im.image.width / im.k, im.image.height / im.k);
    else {
      ctx.font = `${POLICE_LILT}px "Archivo Narrow", "Arial Narrow", sans-serif`; ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic'; ctx.fillStyle = ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 0.6; ctx.lineJoin = 'round';
      ctx.fillText('Lilt', 0, 0); ctx.strokeText('Lilt', 0, 0);
    }
    ctx.restore();
  }
  // une ligne d'état : le logiciel joue (tempo)
  texte(ctx, env.joue ? '120 BPM' : 'STOP', DROITE, n(26), INDICE, 'droite');
  // D-051 : la fenêtre change de taille UNE fois ; le pied suit la fenêtre.
  const grande = e.stutterOn || env.pli > 0.001, y = grande ? Y_PIED : Y_PIED_PLIE, larg = 50, xc = DROITE - larg;
  env.vue = grande ? 1 : H_PLIE / H;
  // Site : à la place de COMPACT (retiré, D-058), la légende de la démo ou du réglage choisi au clavier.
  if (env.legende) texte(ctx, env.legende.txt, GAUCHE, y, env.legende.fort ? C.doux : INDICE, 'gauche', env.legende.a ?? 1);
  choix(ctx, env, MODES[e.mode], xc, y, larg, () => { e.mode = (e.mode + 2) % 3; }, () => { e.mode = (e.mode + 1) % 3; });
  texte(ctx, 'MODE', xc - 6, y, INDICE, 'droite');
  const txt = `NOW: ${e.mode === 1 ? 'TRACK' : 'MIX'}`, xr = xc - 6 - largeur('MODE') - 16;
  texte(ctx, txt, xr, y, C.doux, 'droite');
  px(ctx, xr - largeur(txt) - 6, y + 2, 3, 3, C.rose, vivant ? 0.6 + 0.4 * Math.sin(t * 3) * env.amb : 0.6);
}

export function dessiner(env) {
  const { ctx, e, dt } = env;
  env.vitesseOuverture = 2.2; // ouverture en 0,6 s environ
  // D-060 : le mouvement d'ambiance tourne aussi au repos ; seul le mouvement réduit l'arrête.
  env.amb = env.calme ? 0 : 1;
  env.reaction = env.calme ? 0 : 1;
  // Repli du Stutter : progression linéaire, puis courbe (sortie ease-in 180 ms, entrée ease-out 240 ms).
  const cible = e.stutterOn ? 1 : 0;
  env.pli = env.pli ?? cible;
  if (env.instant) env.pli = cible;
  else env.pli = cible > env.pli ? Math.min(1, env.pli + dt / 0.24) : Math.max(0, env.pli - dt / 0.18);
  env.pliE = cible ? E.out(env.pli) : 1 - (1 - env.pli) ** 3;
  env.bille = env.instant ? cible : (env.bille ?? cible) + (cible - (env.bille ?? cible)) * clamp(dt / 0.08);
  bouger(env);
  champ(env);
  texture(ctx, env);
  gouttes(ctx, env);
  voix(ctx, env);
  stutter(ctx, env);
  cadreHautBas(ctx, env);
}
