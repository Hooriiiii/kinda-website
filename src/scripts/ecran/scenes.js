// Scènes Kinda Plugin de l'écran LED du bloc #lilt (WEB-047 ; WEB-043 et WEB-039 avant).
// WEB-047 (Théo, 2026-12-10 : « les étoiles en fond … on va très vite dans l'espace … et juste le logo qui
// bouge au milieu, on pourrait avoir des petits messages » ; « garder les premières animations de kinda
// écran » ; « mettre en avant kinda mini ») : un seul fond, le champ d'étoiles de l'Hyperespace
// (kinda-ecran src/scenes/mascotte.js), qui tourne sans jamais être coupé (ecran.js le dessine sous toutes
// les scènes, au temps de la page) ; au centre, le logo KINDA vivant, animé par les premières scènes de
// kinda-ecran (src/scenes/logo.js, copiées) : Apparition, Respiration, Tracé, Tramage ; la Licorne
// (mascotte.js) passe, légère, sur « ET DEMAIN ». Kinda Mini : le logo prend son « mini » (le lockup de la
// gamme) dans le Tracé et le garde pour MINI LILT, le plugin et les cinq gestes.
// Un message court de lilt.ecran par scène, sous le logo, en police pixel 5 x 7, simplement (ni étiquette,
// ni surlignage, ni bandeau) : le grand en rose, le petit en rose doux, lettre à lettre.
// Les scènes ne dessinent que leur premier plan, sur un calque transparent : le fond, c'est les étoiles.
// Ce qui change par rapport à kinda-ecran, rien d'autre :
//  - la place : kinda-ecran dessine sur tout l'écran 16:9 ; ici le logo est posé dans le haut de la zone
//    (disposition()), toujours au même endroit et à la même taille (le lockup avec « mini » tient dedans),
//    le message en dessous ;
//  - le temps : les entrées sont avancées pour que le message se lise dès 3 s (Tracé : le trait en 2,1 s au
//    lieu de 2,9, l'encre à 2,3 s au lieu de 3,2) ; le Tracé ne s'efface pas et
//    le Tramage part du logo formé (il se dissout puis se reforme) : le logo reste là d'une scène à l'autre ;
//  - le thème « nuit » seulement ; rendu pixel seulement.
// Le moteur (ecran.js) dessine ces scènes sur un calque à la résolution de kinda-ecran (environ 256 LED
// de large), puis le passe par les LED du bloc ; la scène du plugin est à pleine finesse (fin: true).
import { P, E, fen, clamp, hasard, hex, bayer, logo, positionsLettres, forme, etoile, eclat, point, textePixel, largeurPixel } from './kit.js';
import { MINI } from '../lilt/lilt-n3.js';

// ---- kinda-ecran src/scenes/logo.js : gerbe (copiée telle quelle) ----
// Gerbe d'étincelles sans état : chaque particule est calculée depuis l'instant du jet.
function gerbe(ctx, x, y, age, { n = 18, vitesse = 60, couleur, couleur2, gravite = 40, vie: duree = 1.1, graine = 0 }) {
  if (age < 0 || age > duree) return;
  for (let k = 0; k < n; k++) {
    const a = hasard(k + graine) * Math.PI * 2;
    const v = vitesse * (0.4 + hasard(k * 3 + graine) * 0.8);
    const px = x + Math.cos(a) * v * age;
    const py = y + Math.sin(a) * v * age + gravite * age * age;
    const f = 1 - age / duree;
    if (hasard(k * 7 + graine) > f) continue; // s'éteignent une à une
    if (k % 3 === 0) eclat(ctx, px, py, f > 0.5 ? 2 : 1, couleur2 || couleur);
    else point(ctx, px, py, couleur);
  }
}
const bosse = (d, l) => (Math.abs(d) < l ? Math.cos((d / l) * Math.PI * 0.5) ** 2 : 0); // mascotte.js

// ---- Le fond : Hyperespace (mascotte.js), à vitesse de croisière, sans fin ----
// Un champ d'étoiles qui fonce vers nous depuis (X, Y) ; t est le temps de la page, pas celui de la scène.
export function etoiles(ctx, t, W, H, X = W / 2, Y = H / 2) {
  ctx.fillStyle = P.fond;
  ctx.fillRect(0, 0, W, H);
  const vit = 1.1, avance = t * 0.3;
  const n = Math.round(clamp((150 * W * H) / (256 * 144), 100, 260));
  ctx.lineWidth = 1;
  ctx.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    const z = 1 - ((hasard(k) + avance) % 1);
    const z2 = Math.min(1, z + 0.012 * vit * 4);
    const ax = (hasard(k + 300) - 0.5) * W * 1.2, ay = (hasard(k + 600) - 0.5) * H * 1.2;
    const x = X + ax / (z * 2 + 0.05), y = Y + ay / (z * 2 + 0.05);
    const x2 = X + ax / (z2 * 2 + 0.05), y2 = Y + ay / (z2 * 2 + 0.05);
    const proche = 1 - z;
    ctx.strokeStyle = proche > 0.6 ? P.logo : proche > 0.3 ? P.accent : P.ombre;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x, y);
    ctx.stroke();
    if (proche > 0.85 && k % 5 === 0) etoile(ctx, x, y, 4 + proche * 6, P.doux, t * 2 + k);
  }
}

// ---- La zone et la place du logo ----
// haut, bas : les rangées gardées en haut et en bas (la marge, l'invitation à passer : ecran.js, dans
// l'unité de la scène).
let haut = 0, bas = 0;
export const reserver = (h, b) => { haut = h; bas = b; };
export function zone(W, H) {
  const mx = Math.max(3, Math.round(W * 0.05)), my = Math.max(2, Math.round(H * 0.025));
  return { x: mx, y: haut + my, w: W - 2 * mx, h: H - haut - bas - 2 * my };
}
const paysage = (Z) => Z.w > Z.h * 1.25;
// Le lockup KINDA + « mini » (Figma : le logo 256 x 116, « mini » posé à 251,8 ; 23,6, large de 58,2).
const LOCKUP = 310 / 116;
// Le logo dans le haut de la zone, le message dessous ; h : la hauteur du logo (viewBox de la charte).
export function disposition(W, H) {
  const Z = zone(W, H), pay = paysage(Z), hs = Math.round(Z.h * (pay ? 0.5 : 0.46));
  const S = { x: Z.x, y: Z.y, w: Z.w, h: hs }, T = { x: Z.x, y: Z.y + hs, w: Z.w, h: Z.h - hs };
  const h = Math.round(Math.min(S.h * 0.78, (S.w * (pay ? 0.86 : 0.98)) / LOCKUP));
  const cx = Math.round(S.x + S.w / 2), cy = Math.round(S.y + S.h * (pay ? 0.56 : 0.66));
  return { Z, S, T, h, cx, cy, rect: { x: Math.round(cx - (h * LOCKUP) / 2), y: Math.round(cy - h / 2), w: Math.round(h * LOCKUP), h } };
}

// Le logo KINDA, avec son « mini » qui arrive (m de 0 à 1 : il pousse en ressort et le logo glisse à
// gauche pour que le lockup reste centré). lettre(i) comme logo() ; lettre(6) : le « mini ».
let MINI_P = null;
function kinda(ctx, D, { couleur = P.logo, lettre, contour = 0, m = 0, cy = D.cy }) {
  const h = D.h, k = h / 116, dx = -((LOCKUP * 116 - 256) / 2) * k * E.out(clamp(m * 1.6));
  logo(ctx, { cx: D.cx + dx, cy, h, couleur, lettre, contour });
  const s = E.elastic(clamp(m));
  if (s <= 0 || contour) return;
  const o = (lettre && lettre(6)) || {};
  MINI_P ??= new Path2D(MINI);
  const gauche = D.cx + dx - (256 * k) / 2, top = cy - h / 2;
  ctx.save();
  ctx.translate(gauche + (251.781 + 29.11) * k + (o.dx || 0), top + (23.641 + 34.36) * k + (o.dy || 0));
  if (o.rot) ctx.rotate(o.rot);
  ctx.scale(k * s * (o.sx ?? 1), k * s * (o.sy ?? 1));
  ctx.translate(-29.11, -34.36);
  ctx.fillStyle = o.couleur || couleur;
  ctx.fill(MINI_P);
  ctx.restore();
}

// ---- Le message : police pixel 5 x 7 (une ligne = 3 rangées d'accent, 7 de lettre, 2 d'écart) ----
const LIGNE = 12;
export function bloc(txt, w, h, max = 16) {
  const mots = String(txt || '').trim().split(/\s+/).filter(Boolean);
  for (let s = Math.max(1, max); s >= 1; s--) {
    const lim = Math.floor(w / s), lignes = [];
    let cur = '', ok = true;
    for (const m of mots) {
      const essai = cur ? `${cur} ${m}` : m;
      if (largeurPixel(essai) <= lim) { cur = essai; continue; }
      if (!cur || largeurPixel(m) > lim) { ok = false; break; }
      lignes.push(cur); cur = m;
    }
    if (cur) lignes.push(cur);
    if (ok && (lignes.length * LIGNE - 2) * s <= h) return mesurer(lignes, s);
    if (s === 1) return mesurer(lignes.length ? lignes : mots, 1);
  }
  return mesurer(mots, 1);
}
const mesurer = (lignes, s) => ({ lignes, s, h: (lignes.length * LIGNE - 2) * s, w: Math.max(0, ...lignes.map((l) => largeurPixel(l, s))) });
// Les lettres d'un bloc centré sur cx, haut (accents compris) à y0, jusqu'à la n-ième ; halo : un liseré
// d'un pixel couleur du fond autour de chaque lettre, pour que les étoiles qui passent ne touchent pas le
// texte (ce n'est pas une plaque : il épouse les lettres).
const HALO = [[-1, 0], [1, 0], [0, -1], [0, 1]];
function ecrire(ctx, b, cx, y0, couleur, n = Infinity, halo = false) {
  const out = [];
  let k = 0;
  b.lignes.forEach((l, i) => {
    let x = Math.round(cx - largeurPixel(l, b.s) / 2);
    const y = Math.round(y0 + (i * LIGNE + 3) * b.s);
    for (const c of l) {
      if (k++ >= n) return;
      if (c !== ' ') out.push([c, x, y]);
      x += largeurPixel(c, b.s) + b.s;
    }
  });
  if (halo) for (const [c, x, y] of out) for (const [dx, dy] of HALO) textePixel(ctx, c, x + dx, y + dy, P.fond, b.s);
  for (const [c, x, y] of out) textePixel(ctx, c, x, y, couleur, b.s);
}
// Le grand, le petit (et la liste) sous le logo, lettre à lettre depuis t0 ; t = Infinity : tout écrit.
const CADENCE = 40; // lettres par seconde
function message(ctx, sc, T, t, t0) {
  const g = bloc(sc.grand, T.w, T.h * 0.4, 4), s2 = Math.max(1, Math.floor(g.s / 2));
  const p = bloc(sc.petit, T.w, T.h * 0.3, s2);
  const l = sc.liste?.length ? bloc(sc.liste.join('  '), T.w, T.h * 0.2, s2) : null;
  const e1 = Math.max(4, g.s * 4), e2 = Math.max(4, s2 * 5);
  const total = g.h + e1 + p.h + (l ? e2 + l.h : 0);
  const cx = Math.round(T.x + T.w / 2);
  let y = Math.round(T.y + Math.max(0, T.h - total) * 0.3);
  const n = Math.max(0, (t - t0) * CADENCE), ng = sc.grand.length + 4;
  ecrire(ctx, g, cx, y, P.logo, n, true); y += g.h + e1;
  ecrire(ctx, p, cx, y, P.doux, n - ng, true); y += p.h + e2;
  if (l) ecrire(ctx, l, cx, y, P.accent, n - ng - sc.petit.length - 4, true);
}

// ---- Les scènes (premier plan seulement) ----

// nom : Apparition (logo.js) : les lettres tombent une à une, rebondissent et s'écrasent ; l'étoile arrive
// en tournoyant et éclate ; le logo s'en va en rétrécissant à la fin (sa sortie).
function apparition(sc) {
  return {
    id: sc.id, ecran: 'hyperespace+apparition', duree: 7.5, pose: 4.5,
    dessin(ctx, t, { W, H }) {
      const D = disposition(W, H), { h, cx, cy } = D, u = h / 60; // kinda-ecran : un logo de 60 pixels
      const pos = positionsLettres();
      const sortie = E.in(fen(t, 6.6, 7.3));
      kinda(ctx, D, {
        lettre: (i) => {
          if (i === 5) {
            const v = fen(t, 1.5, 2.6);
            if (v <= 0) return { cache: true };
            const s = E.elastic(v) * (1 - sortie);
            return { sx: s, sy: s, rot: (1 - E.out(v)) * -Math.PI * 3 + Math.sin(t * 2) * 0.08 };
          }
          const t0 = 0.2 + i * 0.13;
          const v = fen(t, t0, t0 + 1.0);
          if (v <= 0) return { cache: true };
          const dy = -(1 - E.bounce(v)) * H;
          const choc = v > 0.36 && v < 0.62 ? Math.sin(((v - 0.36) / 0.26) * Math.PI) * 0.28 : 0;
          const s = 1 - sortie;
          return { dy: dy + sortie * -10 * u, sy: (1 - choc) * s, sx: (1 + choc * 0.7) * s, pivot: 'sol', rot: Math.sin(t * 1.7 + i) * 0.02 };
        },
      });
      const star = pos[5];
      gerbe(ctx, cx + star.x * h, cy + star.y * h, t - 1.95, { n: 26, vitesse: 70 * u, couleur: P.doux, couleur2: P.eclat, graine: 3 });
      for (let i = 0; i < 5; i++) gerbe(ctx, cx + pos[i].x * h, cy + h * 0.45, t - (0.2 + i * 0.13 + 0.36), { n: 8, vitesse: 30 * u, gravite: 60 * u, vie: 0.5, couleur: P.accent, graine: i * 11 });
      message(ctx, sc, D.T, t, 1.6);
    },
  };
}

// but, gestes : Respiration (logo.js) : le logo flotte, les lettres ondulent comme de la gelée, l'étoile
// scintille. mini : avec son « mini » (gestes : les cinq gestes de Mini Lilt).
function respiration(sc, mini) {
  return {
    id: sc.id, ecran: 'hyperespace+respiration', duree: 8, pose: 4,
    dessin(ctx, t, { W, H }) {
      const D = disposition(W, H), { h } = D, u = h / 60;
      const lettre = (i) => {
        if (i === 5) {
          const p = 1 + Math.max(0, Math.sin(t * 2.4)) ** 8 * 0.35;
          return { rot: Math.sin(t * 0.9) * 0.35, sx: p, sy: p };
        }
        const ph = t * 2.2 - i * 0.65, j = Math.sin(ph + 1.2) * 0.05;
        return { dy: Math.sin(ph) * 3.6 * u, rot: Math.sin(t * 1.6 - i * 0.5) * 0.05, sy: 1 + j, sx: 1 - j * 0.8, pivot: 'sol' };
      };
      const cy = D.cy + Math.sin(t * 1.1) * 2 * u;
      kinda(ctx, D, { lettre, m: mini ? 1 : 0, cy });
      const st = positionsLettres()[5];
      if (!mini && Math.sin(t * 2.4) > 0.85) eclat(ctx, D.cx + st.x * h + h * 0.12, cy + st.y * h - h * 0.08, Math.max(2, Math.round(u * 1.5)), P.eclat);
      message(ctx, sc, D.T, t, 0.5);
    },
  };
}

// gamme : Tracé (logo.js) : le contour du logo se dessine au trait, puis se remplit comme une encre qui
// coule ; puis son « mini » arrive : KINDA mini. Il ne s'efface pas : le Tramage le reprend tel quel.
function trace(sc) {
  return {
    id: sc.id, ecran: 'hyperespace+trace', duree: 7.5, pose: 6,
    dessin(ctx, t, { W, H }) {
      const D = disposition(W, H), { h, cx, cy } = D, u = h / 60;
      const lettre = (i) => ({ trace: E.inOut(fen(t, 0.2 + i * 0.18, 1.3 + i * 0.18)) });
      const m = fen(t, 3.3, 4.1);
      kinda(ctx, D, { contour: Math.max(1, (1.3 * h) / 72), lettre, m }); // kinda-ecran : 1,3 pour un logo de 72
      const fill = E.out(fen(t, 2.3, 3.3));
      if (fill > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, cy + h * 0.6 - fill * h * 1.4, W, H);
        ctx.clip();
        kinda(ctx, D, { lettre: (i) => ({ dy: Math.sin(t * 6 + i) * (1 - fill) * 2 * u }), m });
        ctx.restore();
      }
      const v = fen(t, 0.2, 2.2);
      if (v > 0 && v < 1) eclat(ctx, cx - h + v * h * 2, cy + Math.sin(v * 30) * h * 0.3, 2, P.eclat);
      message(ctx, sc, D.T, t, 1.6);
    },
  };
}

// premier : Tramage (logo.js) : le logo (KINDA mini) se dissout en pixels de trame, balayé de gauche à
// droite, et se reforme. Il part formé (le Tracé l'a laissé là).
function tramage(sc) {
  return {
    id: sc.id, ecran: 'hyperespace+tramage', duree: 8.8, pose: 3.5,
    dessin(ctx, t, { W, H, calque }) {
      const D = disposition(W, H), { rect } = D, u = D.h / 60;
      const c = calque(0);
      c.clearRect(0, 0, W, H);
      kinda(c, D, { couleur: '#fff', m: 1, lettre: (i) => ({ dy: Math.sin(t * 2 - i * 0.7) * 2 * u }) });
      const x0 = Math.max(0, rect.x - 2), y0 = Math.max(0, Math.round(rect.y - 4 * u)), w = Math.min(W - x0, rect.w + 4), hh = Math.min(H - y0, Math.round(rect.h + 8 * u));
      if (w > 0 && hh > 0) {
        const masque = c.getImageData(x0, y0, w, hh).data;
        const img = c.createImageData(w, hh), d = img.data;
        const [l, a] = [hex(P.logo), hex(P.accent)];
        const rev = 1 - E.inOut(fen(t, 4.6, 6.2)) + E.inOut(fen(t, 6.6, 8.2));
        for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4;
          if (masque[i + 3] <= 100) continue;
          const r = clamp(rev * 1.7 - (x / w) * 0.7), b = bayer(x0 + x, y0 + y);
          const c3 = b < r ? l : b < r + 0.12 ? a : null;
          if (!c3) continue;
          d[i] = c3[0]; d[i + 1] = c3[1]; d[i + 2] = c3[2]; d[i + 3] = 255;
        }
        c.putImageData(img, x0, y0);
        ctx.drawImage(c.canvas, x0, y0, w, hh, x0, y0, w, hh);
      }
      message(ctx, sc, D.T, t, 0.5);
    },
  };
}

// payant : Licorne (mascotte.js) : la licorne-pégase traverse en volant au-dessus du logo, laisse une
// traînée d'étoiles ; chaque lettre saute quand elle passe au-dessus.
function licorne(sc) {
  return {
    id: sc.id, ecran: 'hyperespace+licorne', duree: 7.5, pose: 4,
    dessin(ctx, t, { W, H }) {
      const D = disposition(W, H), { h, cx } = D, q = h / 60;
      const hl = Math.round(h * 0.55), m = hl * 1.4;
      const traj = (tt) => {
        const u = (tt - 0.3) / 4.6; // traversée en 4,6 s (kinda-ecran : 6,5 s sur 9)
        return { x: -m + u * (W + 2 * m), y: D.rect.y - hl * 0.3 + Math.sin(tt * 2.6) * hl * 0.15, u };
      };
      for (let k = 1; k < 26; k++) {
        const tt = t - k * 0.06;
        if (tt < 0) break;
        const p = traj(tt);
        if (p.u > 1 || p.u < 0) continue;
        const f = 1 - k / 26, y = p.y + (8 + k * 0.5) * q;
        if (k % 4 === 0) etoile(ctx, p.x - 14 * q, y, (3 + f * 4) * q, k % 8 ? P.doux : P.accent, tt * 3);
        else if (hasard(k + Math.floor(tt * 10)) < f) point(ctx, p.x - 14 * q + (hasard(k) - 0.5) * 6 * q, y, P.doux);
      }
      const p = traj(t), pos = positionsLettres();
      kinda(ctx, D, {
        lettre: (i) => {
          const b = p.u >= 0 && p.u <= 1 ? bosse(p.x - (cx + pos[i].x * h) - 10 * q, 26 * q) : 0;
          return { dy: -b * 10 * q, sy: 1 + b * 0.12, sx: 1 - b * 0.08, rot: b * 0.15 * (i % 2 ? 1 : -1), pivot: 'sol' };
        },
      });
      if (p.u >= 0 && p.u <= 1) {
        const bat = Math.sin(t * 14);
        forme(ctx, 'licorne-pleine', { cx: p.x, cy: p.y, h: hl, sy: 1 + bat * 0.07, sx: 1 - bat * 0.03, rot: Math.sin(t * 2.6 + 1) * 0.12, couleur: P.eclat });
      }
      message(ctx, sc, D.T, t, 0.6);
    },
  };
}

// plugin : Mini Lilt lui-même (lilt-n3.js, dessiné par moteur.js dans sa fenêtre de 456 x 352), réduit
// sur la grille de LED à pleine finesse (fin : ecran.js le dessine sans le calque de kinda-ecran) :
// chaque LED prend la couleur moyenne de ce qu'elle couvre. Il vit (démo automatique). Il reste jusqu'au
// clic (ou ~12 s). Les étoiles passent autour de sa fenêtre.
// Portrait (WEB-040) : seule la rangée Voice + Texture (y 44 à 192), coupée en deux avant le losange de
// TEXTURE (x 243) et empilée (Voice dessus, Texture dessous), à peu près 2x plus grande.
const RANGEE = { y: 44, h: 148, voix: [0, 242], texture: [238, 456] };
function plugin(fenetre) {
  return {
    id: 'plugin', ecran: 'hyperespace+plugin', duree: 12, plugin: true, fin: true,
    dessin(ctx, t, { W, H, place }) {
      const Z = zone(W, H);
      const c = fenetre.dessiner(t);
      const dessiner = (sx, sy, sw, sh, x, y, k) => {
        if (!c) return;
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(c, sx, sy, sw, sh, x, y, Math.round(sw * k), Math.round(sh * k));
        ctx.restore();
      };
      if (H > W) {
        const { y: sy, h: sh, voix: [a0, a1], texture: [b0, b1] } = RANGEE, wa = a1 - a0, wb = b1 - b0, ecart = 6;
        const k = Math.min((W - 4) / wa, (Z.h - ecart) / (2 * sh));
        const ha = Math.round(sh * k), y = Math.round(Z.y + (Z.h - 2 * ha - ecart) / 2);
        const xa = Math.round((W - wa * k) / 2), xb = Math.round((W - wb * k) / 2);
        dessiner(a0, sy, wa, sh, xa, y, k);
        dessiner(b0, sy, wb, sh, xb, y + ha + ecart, k);
        place?.({ x: xa - a0 * k, y: y - sy * k, w: fenetre.W * k, h: fenetre.H * k, dw: Math.round(wa * k) });
        return;
      }
      const k = Math.min(Z.w / fenetre.W, Z.h / fenetre.H);
      const w = Math.round(fenetre.W * k), h = Math.round(fenetre.H * k);
      const x = Math.round(Z.x + (Z.w - w) / 2), y = Math.round(Z.y + (Z.h - h) / 2);
      dessiner(0, 0, fenetre.W, fenetre.H, x, y, k);
      place?.({ x, y, w, h });
    },
  };
}

// L'invitation à passer (WEB-040) : petite, fixe, sous la zone, sur toutes les scènes, à pleine finesse ;
// rend sa place.
const INDICE = 10; // une ligne de texte pixel à la taille 1 (accents compris)
const ECART_INDICE = 6; // LED entre le bord et le pied des lettres : le cadre du focus passe dessous
export function indice(ctx, txt, W, H, marge) {
  if (!txt) return null;
  const b = bloc(txt, W - 6, INDICE, 1), cx = Math.round(W / 2), y = H - marge - ECART_INDICE - INDICE, x = Math.round(cx - b.w / 2);
  ctx.fillStyle = P.fond; ctx.fillRect(x - 2, y, b.w + 4, b.h + 1);
  ecrire(ctx, b, cx, y, P.doux);
  return { x, y, w: b.w, h: b.h };
}
export const reserveIndice = (marge) => marge + ECART_INDICE + INDICE + 4;

// Mouvement réduit : une affiche fixe sur les étoiles : le logo KINDA mini et son message (la gamme).
export function affiche(textes) {
  const sc = textes.scenes.find((s) => s.id === 'gamme') || textes.scenes[0];
  return {
    id: 'affiche', ecran: 'affiche', duree: Infinity, pose: 0,
    dessin(ctx, t, { W, H }) {
      const D = disposition(W, H);
      kinda(ctx, D, { m: 1 });
      message(ctx, sc, D.T, Infinity, 0);
    },
  };
}

const FAITES = { nom: apparition, but: (sc) => respiration(sc, false), gamme: trace, premier: tramage, gestes: (sc) => respiration(sc, true), payant: licorne };
// La boucle : les scènes de site.json dans leur ordre, le plugin glissé en deuxième, juste après le nom
// (WEB-040 : il se voit tout de suite). Une scène inconnue de site.json prend la Respiration.
export function scenes(textes, fenetre) {
  const liste = textes.scenes.map((sc) => (FAITES[sc.id] || respiration)(sc));
  liste.splice(1, 0, plugin(fenetre));
  return liste;
}
