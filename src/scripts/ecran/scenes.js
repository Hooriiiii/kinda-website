// Scènes Kinda Plugin de l'écran LED du bloc #lilt (WEB-043 ; WEB-039 avant).
// Le code des scènes est COPIÉ de kinda-ecran (Théo) : src/scenes/logo.js (apparition, tramage, glitch
// « Signal rose », pixels, gerbe, poussière), src/scenes/mascotte.js (licorne, hyperespace, motif, tempo)
// et src/scenes/infos.js (actus : étiquette, surlignage, bandeau). Ce qui change pour le site, rien d'autre :
//  - la zone : kinda-ecran dessine sur tout l'écran 16:9 (W/2, H/2, H * 0,42) ; ici l'écran est le bloc
//    entier, en paysage comme en portrait, mordu en haut et en bas par les joints tramés et l'invitation
//    à passer : chaque scène pose son mouvement dans la zone (zone()), en haut (la scène) et son texte en
//    dessous ; fonds, étoiles, papier peint et égaliseur gardent tout l'écran ;
//  - le texte : celui de site.json (lilt.ecran.scenes : { id, grand, petit, liste? }) à la place des
//    données de démo (pas de Chiffres, Invité ni Direct : W-005) ; le grand en police pixel, le petit
//    surligné comme les titres d'Actus ;
//  - le temps : les entrées sont avancées pour que le texte se lise dès 3 s (hyperespace : le saut à 2 s
//    au lieu de 5 s ; motif : le retournement à 2,2 s au lieu de 5,5 s) ;
//  - Tempo bat à 124 BPM sans micro (jamais de getUserMedia sur le site) ;
//  - le thème « nuit » seulement ; rendu pixel seulement.
// Le moteur (ecran.js) dessine ces scènes sur un calque à la résolution de kinda-ecran (environ 256 LED
// de large, 1 pixel logique = k x k LED), puis le passe par les LED du bloc ; la scène du plugin, elle,
// est dessinée à la pleine finesse de la grille (fin: true).
// La boucle (scenes()) : nom (Apparition, puis le logo explose en Pixels), le plugin, but (Actus, en
// Signal rose sur un fond de Tramage), gamme (Motif : la carte se retourne de KINDA à KINDA mini),
// premier (Hyperespace : MINI LILT arrive sur le saut), gestes (Tempo : les cinq gestes en étiquettes),
// payant (Licorne : chaque lettre saute à son passage).
import { P, E, fen, clamp, hasard, hex, bayer, logo, positionsLettres, ratioLogo, forme, etoile, eclat, point, textePixel, largeurPixel, mesure, couper, etiquette, surligne } from './kit.js';
import { MINI } from '../lilt/lilt-n3.js';

// ---- kinda-ecran src/scenes/logo.js : gerbe, poussière (copiées telles quelles) ----
// Gerbe d'étincelles sans état : chaque particule est calculée depuis l'instant du jet.
export function gerbe(ctx, x, y, age, { n = 18, vitesse = 60, couleur, couleur2, gravite = 40, vie: duree = 1.1, graine = 0 }) {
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
// Poussière d'étoiles qui monte doucement, tout l'écran.
export function poussiere(ctx, t, W, H, couleur, n = 40, vitesse = 6) {
  for (let k = 0; k < n; k++) {
    const x = (hasard(k) * W + Math.sin(t * 0.5 + k) * 4 + W) % W;
    const y = (((hasard(k + 99) * H - t * vitesse * (0.5 + hasard(k + 7))) % H) + H) % H;
    const tw = Math.sin(t * 3 + k * 2.1);
    if (tw > 0.75) eclat(ctx, x, y, 1, couleur);
    else if (tw > -0.3) point(ctx, x, y, couleur);
  }
}
const bosse = (d, l) => (Math.abs(d) < l ? Math.cos((d / l) * Math.PI * 0.5) ** 2 : 0); // mascotte.js

// ---- La zone (site) ----
// haut, bas : les rangées prises par le joint du haut et par le joint du bas + l'invitation (ecran.js,
// dans l'unité de la scène). Les scènes posent leur texte dans la zone ; le fond prend tout l'écran.
let haut = 0, bas = 0;
export const reserver = (h, b) => { haut = h; bas = b; };
export function zone(W, H) {
  const mx = Math.max(3, Math.round(W * 0.05)), my = Math.max(2, Math.round(H * 0.025));
  return { x: mx, y: haut + my, w: W - 2 * mx, h: H - haut - bas - 2 * my };
}
// La zone coupée en deux : la scène en haut (part de la hauteur), le texte en dessous.
const partage = (Z, part) => { const h = Math.round(Z.h * part); return [{ ...Z, h }, { x: Z.x, y: Z.y + h, w: Z.w, h: Z.h - h }]; };
const paysage = (Z) => Z.w > Z.h * 1.25;

// ---- Le grand : police pixel 5 x 7 (une ligne = 3 rangées d'accent, 7 de lettre, 2 d'écart) ----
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
// Les lettres d'un bloc centré sur cx, haut (accents compris) à y0 : { c, x, y (haut de la lettre), k }.
function lettres(b, cx, y0) {
  const out = [];
  let k = 0;
  b.lignes.forEach((l, i) => {
    let x = Math.round(cx - largeurPixel(l, b.s) / 2);
    const y = Math.round(y0 + (i * LIGNE + 3) * b.s);
    for (const c of l) {
      out.push({ c, x, y, k: c === ' ' ? -1 : k++ });
      x += largeurPixel(c, b.s) + b.s;
    }
  });
  return out;
}
function ecrire(ctx, b, cx, y0, couleur) {
  for (const L of lettres(b, cx, y0)) if (L.c !== ' ') textePixel(ctx, L.c, L.x, L.y, couleur, b.s);
}
// Une lettre pixel déformée comme les lettres du logo (pivot au pied de la lettre).
function lettre(ctx, L, s, couleur, { dx = 0, dy = 0, sx = 1, sy = 1, rot = 0 } = {}) {
  const w = largeurPixel(L.c, s);
  ctx.save();
  ctx.translate(L.x + w / 2 + dx, L.y + 7 * s + dy);
  if (rot) ctx.rotate(rot);
  ctx.scale(sx, sy);
  textePixel(ctx, L.c, -w / 2, -7 * s, couleur, s);
  ctx.restore();
}

// ---- Le petit : surligné, comme les titres d'Actus (kinda-ecran infos.js, surligne) ----
function petitBloc(ctx, txt, R, max = 16) {
  let px = Math.max(8, Math.min(max, Math.floor(R.h / 1.3)));
  let lignes = [txt];
  for (; px >= 8; px--) {
    lignes = couper(ctx, txt, R.w - px * 0.5, px);
    if (lignes.length * Math.round(px * 1.3) <= R.h && lignes.every((l) => mesure(ctx, l, px) <= R.w - px * 0.5)) break;
  }
  px = Math.max(8, px);
  return { px, lignes, h: lignes.length * Math.round(px * 1.3) };
}
// Les lignes se balaient une à une depuis t0 (infos.js : 0,04 + j x 0,06 du cycle de 5 s) ; la dernière
// sur le rose, les autres sur l'ombre. align : 'centre' ou 'gauche' (x = bord gauche).
function petitDessin(ctx, L, x, y0, t, t0, align = 'centre') {
  const pas = Math.round(L.px * 1.3);
  L.lignes.forEach((l, j) => {
    const p = E.out(fen(t, t0 + j * 0.3, t0 + 0.8 + j * 0.3));
    if (p <= 0) return;
    const w = mesure(ctx, l, L.px), der = j === L.lignes.length - 1;
    const xl = align === 'centre' ? Math.round(x - w / 2) : x;
    surligne(ctx, l, xl, y0 + j * pas + Math.round(L.px * 0.95), { px: L.px, fond: der ? P.logo : P.ombre, couleur: der ? P.surLogo : P.texte, progres: p });
  });
}

// Le grand puis le petit, centrés ensemble dans R ; renvoie leur mise en page.
function copie(ctx, sc, R, max = 4) {
  const g = bloc(sc.grand, R.w, R.h * 0.5, max);
  const ecart = Math.max(3, g.s * 2);
  const p = petitBloc(ctx, sc.petit, { w: R.w * 0.94, h: R.h - g.h - ecart }, Math.max(10, g.s * 4 + 2));
  const y0 = Math.round(R.y + (R.h - g.h - ecart - p.h) / 2);
  return { g, p, cx: Math.round(R.x + R.w / 2), yg: y0, yp: y0 + g.h + ecart };
}

// ---- kinda-ecran logo.js, tramage : l'apparition en trame, balayée de gauche à droite ----
// Le texte (ou toute forme blanche du calque) recopié pixel par pixel selon un seuil de trame :
// bayer < r : la couleur ; juste au-dessus : l'accent (le bord du balayage).
function trame(ctx, c, x, y, w, h, rev, couleur) {
  if (w <= 0 || h <= 0) return;
  const m = c.getImageData(x, y, w, h).data;
  const pass = (coul, test) => {
    ctx.fillStyle = coul;
    for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) {
      if (m[(yy * w + xx) * 4 + 3] < 100) continue;
      const r = clamp(rev * 1.7 - (xx / w) * 0.7), b = bayer(x + xx, y + yy);
      if (test(b, r)) ctx.fillRect(x + xx, y + yy, 1, 1);
    }
  };
  pass(couleur, (b, r) => b < r);
  pass(P.accent, (b, r) => b >= r && b < r + 0.12);
}
// Le fond du Tramage : trame ondulante, ombre sur fond (logo.js, tramage, tel quel).
function fondTrame(ctx, t, W, H) {
  const img = ctx.createImageData(W, H), d = img.data;
  const [f, o] = [hex(P.fond), hex(P.ombre)];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4;
    const v = 0.5 + 0.5 * Math.sin(x * 0.045 + t * 0.9) * Math.cos(y * 0.07 - t * 0.6);
    const c3 = bayer(x, y) < v * 0.42 ? o : f;
    d[i] = c3[0]; d[i + 1] = c3[1]; d[i + 2] = c3[2]; d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}

// ---- Les scènes ----

// nom : Apparition (logo.js) : les lettres tombent une à une, rebondissent et s'écrasent ; l'étoile
// arrive en tournoyant et éclate. Le grand s'allume en trame dessous, le petit se surligne. À la fin, le
// logo explose en particules (Pixels, logo.js) : le plugin arrive par la trame juste après.
const EXPLOSION = 5.8;
let cachePixels = null;
function apparition(sc) {
  return {
    id: sc.id, ecran: 'apparition+pixels', duree: 7.5, pose: 4.5,
    dessin(ctx, t, { W, H, calque }) {
      ctx.fillStyle = P.fond;
      ctx.fillRect(0, 0, W, H);
      const Z = zone(W, H), [S, T] = partage(Z, paysage(Z) ? 0.5 : 0.42);
      const h = Math.round(Math.min(S.h * 0.86, (S.w * 0.92) / ratioLogo()));
      const cx = Math.round(S.x + S.w / 2), cy = Math.round(S.y + S.h * 0.52);
      const u = h / 60; // kinda-ecran : un logo de 60 pixels (144 x 0,42) ; vitesses à l'échelle
      const pos = positionsLettres();
      if (t < EXPLOSION) {
        logo(ctx, {
          cx, cy, h, couleur: P.logo,
          lettre: (i) => {
            if (i === 5) {
              // L'étoile : grossit en ressort et tourne.
              const v = fen(t, 1.5, 2.6);
              if (v <= 0) return { cache: true };
              const s = E.elastic(v);
              return { sx: s, sy: s, rot: (1 - E.out(v)) * -Math.PI * 3 + Math.sin(t * 2) * 0.08 };
            }
            const t0 = 0.2 + i * 0.13;
            const v = fen(t, t0, t0 + 1.0);
            if (v <= 0) return { cache: true };
            const dy = -(1 - E.bounce(v)) * H;
            // Écrasement au premier contact (v ≈ 0,36), puis rebonds amortis.
            const choc = v > 0.36 && v < 0.62 ? Math.sin(((v - 0.36) / 0.26) * Math.PI) * 0.28 : 0;
            return { dy, sy: 1 - choc, sx: 1 + choc * 0.7, pivot: 'sol', rot: Math.sin(t * 1.7 + i) * 0.02 };
          },
        });
        // Éclats : à l'arrivée de l'étoile, puis à chaque atterrissage.
        const star = pos[5];
        gerbe(ctx, cx + star.x * h, cy + star.y * h, t - 1.95, { n: 26, vitesse: 70 * u, couleur: P.doux, couleur2: P.eclat, graine: 3 });
        for (let i = 0; i < 5; i++) gerbe(ctx, cx + pos[i].x * h, cy + h * 0.45, t - (0.2 + i * 0.13 + 0.36), { n: 8, vitesse: 30 * u, gravite: 60 * u, vie: 0.5, couleur: P.accent, graine: i * 11 });
      } else {
        // Pixels (logo.js) : le logo échantillonné en pixels, qui s'envolent en tourbillon.
        const cle = `${W}x${H}:${cx},${cy},${h}`;
        if (!cachePixels || cachePixels.cle !== cle) {
          const c = calque(0);
          c.clearRect(0, 0, W, H);
          logo(c, { cx, cy, h, couleur: '#fff' });
          const m = c.getImageData(0, 0, W, H).data, pts = [];
          for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[(y * W + x) * 4 + 3] > 120) pts.push([x, y]);
          cachePixels = { cle, pts };
        }
        const cols = [P.logo, P.accent, P.doux];
        cachePixels.pts.forEach(([x, y], k) => {
          const dx = x - cx, dy = y - cy;
          const e = E.in(fen(t, EXPLOSION + hasard(k) * 0.4, EXPLOSION + 1.0 + hasard(k) * 0.4));
          const ang = Math.atan2(dy, dx) + e * 2.5;
          const R = Math.hypot(dx, dy) * (1 + e * (1.5 + hasard(k + 3) * 2.5));
          point(ctx, cx + Math.cos(ang) * R, cy + Math.sin(ang) * R + Math.sin(t * 2 + k) * e * 4, e > 0.05 ? cols[k % 3] : P.logo);
        });
      }
      // le grand en trame (Tramage), le petit surligné
      const L = copie(ctx, sc, T);
      const c = calque(1);
      c.clearRect(0, 0, W, H);
      ecrire(c, L.g, L.cx, L.yg, '#fff');
      const x0 = Math.max(0, L.cx - (L.g.w >> 1) - 1);
      trame(ctx, c, x0, Math.max(0, L.yg), Math.min(W - x0, L.g.w + 2), L.g.h + 1, E.inOut(fen(t, 1.2, 2.3)), P.logo);
      petitDessin(ctx, L.p, L.cx, L.yp, t, 2.2);
    },
  };
}

// but : Actus (infos.js) : petit logo en haut, le grand en étiquette, le petit en titre surligné qui se
// balaie, le bandeau défilant en bas (les noms de toutes les scènes, séparés par des étoiles). L'image
// passe par le Signal rose (logo.js, glitch : bandes décalées, blocs recopiés, balayage, lignes sombres),
// par salves à l'entrée et une fois au milieu ; le fond est la trame ondulante du Tramage.
function actus(sc, tous) {
  return {
    id: sc.id, ecran: 'actus+glitch+tramage', duree: 8, pose: 3.5,
    dessin(ctx, t, { W, H, calque }) {
      const c = calque(2);
      fondTrame(c, t, W, H);
      const Z = zone(W, H);
      // Bandeau défilant (police pixel), séparé par des étoiles, en bas de la zone.
      const bh = 13, by = Z.y + Z.h - bh + 3;
      const lh = Math.round(clamp(Z.h * 0.16, 12, 30));
      logo(c, { cx: Math.round(Z.x + (lh * ratioLogo()) / 2), cy: Math.round(Z.y + lh / 2), h: lh, couleur: P.logo, lettre: (i) => (i === 5 ? { rot: Math.sin(t * 2) * 0.3 } : { dy: Math.sin(t * 2.4 - i * 0.6) * 0.8 }) });
      // le titre : le plus grand qui tient sur trois lignes entre le logo et le bandeau
      const pe = Math.round(clamp(Z.h * 0.075, 9, 16));
      const haut0 = Z.y + lh + 4, libre = by - 3 - 6 - haut0 - Math.ceil(pe * 1.45) - 6;
      const L = petitBloc(c, sc.petit, { w: Z.w, h: libre }, Math.round(clamp(Z.h * 0.2, 12, 40)));
      const yE = Math.round(haut0 + (libre - L.h) / 2);
      const e = E.back(fen(t, 0.2, 0.6));
      if (e > 0) {
        c.save(); c.translate(Z.x, yE); c.scale(e, e);
        etiquette(c, sc.grand, 0, 0, { px: pe, fond: P.accent, couleur: P.surAccent });
        c.restore();
      }
      petitDessin(c, L, Z.x + Math.ceil(L.px * 0.18), yE + Math.ceil(pe * 1.45) + 6, t, 0.5, 'gauche');
      c.fillStyle = P.logo;
      c.fillRect(0, by - 3, W, bh);
      const seg = tous.map((x) => largeurPixel(x) + 18);
      const total = seg.reduce((s, v) => s + v, 0);
      let x = -((t * 28) % total);
      while (x < W) {
        tous.forEach((it, j) => {
          if (x < W && x + seg[j] > 0) {
            textePixel(c, it, x, by, P.surLogo);
            etoile(c, x + seg[j] - 9, by + 3, 7, P.surLogo, t * 2 + j);
          }
          x += seg[j];
        });
      }
      // Signal rose : par salves (logo.js : sin(2,3 t) + sin(5,1 t) > 1,1), seulement à l'entrée et vers
      // 5,8 s ici, pour que le titre se lise.
      const salve = (t < 1.4 || Math.abs(t - 5.8) < 0.25) && Math.sin(t * 2.3 * 4) + Math.sin(t * 5.1 * 4) > 0.2;
      const graine = Math.floor(t * 14);
      const r = (k) => hasard(graine * 31 + k);
      if (salve) for (let k = 0; k < 5; k++) {
        const sx = r(k * 4) * W, sy = r(k * 4 + 1) * H, w = 10 + r(k * 4 + 2) * 50, hh = 2 + r(k * 4 + 3) * 10;
        c.drawImage(c.canvas, sx, sy, w, hh, sx + (r(k + 50) - 0.5) * 30, sy, w, hh);
      }
      // Recopie ligne par ligne avec décalage horizontal (bandes).
      ctx.fillStyle = P.fond;
      ctx.fillRect(0, 0, W, H);
      for (let y = 0; y < H; y++) {
        const bande = Math.floor(y / 6);
        const off = salve && hasard(bande + graine * 7) > 0.6 ? (hasard(bande * 3 + graine) - 0.5) * 24 : 0;
        ctx.drawImage(c.canvas, 0, y, W, 1, Math.round(off), y, W, 1);
      }
      // Balayage : une ligne claire qui descend, et lignes paires assombries.
      const yb = (t * 40) % (H + 20) - 10;
      ctx.fillStyle = P.doux + '33';
      ctx.fillRect(0, yb, W, 3);
      ctx.fillStyle = P.fond + '40';
      for (let y = 0; y < H; y += 2) ctx.fillRect(0, y, W, 1);
    },
  };
}

// gamme : Motif (mascotte.js) : papier peint d'étoiles et de licornes qui défile en diagonale ; une
// carte rebondit au centre et se retourne de KINDA à KINDA mini (le logo de la gamme, au lieu de KINDA
// news) ; le petit se surligne dessous.
let MINI_P = null;
function motif(sc) {
  return {
    id: sc.id, ecran: 'motif', duree: 8, pose: 4,
    dessin(ctx, t, { W, H }) {
      ctx.fillStyle = P.fond;
      ctx.fillRect(0, 0, W, H);
      const cell = 30;
      const off = (t * 10) % (cell * 2);
      for (let j = -2; j < H / cell + 2; j++) {
        for (let i = -2; i < W / cell + 2; i++) {
          const x = i * cell + (j % 2 ? cell / 2 : 0) + off;
          const y = j * cell - off * 0.6;
          const k = (i + j * 7) & 1;
          if (k) etoile(ctx, x, y, 10, P.ombre, t * 0.8 + i + j);
          else forme(ctx, 'licorne-contour', { cx: x, cy: y, h: 16, couleur: P.ombre, sy: 1 + Math.sin(t * 3 + i + j) * 0.05 });
        }
      }
      const Z = zone(W, H), [S, T] = partage(Z, paysage(Z) ? 0.6 : 0.5);
      // Carte : entrée en rebond, retournement (échelle horizontale en cosinus).
      const ent = E.back(fen(t, 0.1, 0.8));
      const tour = fen(t, 2.2, 3.0);
      const sxc = Math.cos(tour * Math.PI);
      const mini = tour > 0.5;
      const ch0 = Math.min(S.h * 0.94, (S.w * 0.92) / 1.6);
      const cw = ch0 * 1.6 * ent, ch = ch0 * ent;
      if (ent > 0.01) {
        ctx.save();
        ctx.translate(Math.round(S.x + S.w / 2), Math.round(S.y + S.h / 2) + Math.sin(t * 1.3) * 2);
        ctx.rotate(Math.sin(t * 0.9) * 0.03);
        ctx.scale(Math.abs(sxc) || 0.01, 1);
        ctx.fillStyle = P.ombre;
        ctx.beginPath(); ctx.roundRect(-cw / 2 + 3, -ch / 2 + 4, cw, ch, 8); ctx.fill();
        ctx.fillStyle = mini ? P.logo : P.fond;
        ctx.beginPath(); ctx.roundRect(-cw / 2, -ch / 2, cw, ch, 8); ctx.fill();
        ctx.strokeStyle = P.logo; ctx.lineWidth = 1.5; ctx.stroke();
        const lettre = (i) => ({ dy: Math.sin(t * 2.5 - i * 0.6) * 1.2 });
        if (!mini) logo(ctx, { cx: 0, cy: 0, h: ch * 0.5, couleur: P.logo, lettre });
        else {
          // KINDA + « mini » en exposant (le logo de la gamme ; tracé MINI de lilt-n3.js)
          const h = ch * 0.46, lw = h * ratioLogo(), dx = -h * 0.27;
          logo(ctx, { cx: dx, cy: 2, h, couleur: P.fond, lettre });
          MINI_P ??= new Path2D(MINI);
          const k = (34.36 * h) / 116 / 34.36;
          ctx.translate(dx - lw / 2 + (251.781 * h) / 116, 2 - h / 2 + (23.641 * h) / 116);
          ctx.scale(k, k);
          ctx.fillStyle = P.fond;
          ctx.fill(MINI_P);
        }
        ctx.restore();
      }
      const p = petitBloc(ctx, sc.petit, { w: T.w * 0.94, h: T.h * 0.9 }, 18);
      petitDessin(ctx, p, Math.round(T.x + T.w / 2), Math.round(T.y + (T.h - p.h) / 2), t, 2.6);
    },
  };
}

// premier : Hyperespace (mascotte.js) : un champ d'étoiles fonce vers nous, accélère jusqu'au saut, et
// le grand (MINI LILT, au lieu du logo) arrive sur le coup ; le petit se surligne dessous.
function hyperespace(sc) {
  return {
    id: sc.id, ecran: 'hyperespace', duree: 8, pose: 4,
    dessin(ctx, t, { W, H, calque }) {
      ctx.fillStyle = P.fond;
      ctx.fillRect(0, 0, W, H);
      const Z = zone(W, H), [S, T] = partage(Z, paysage(Z) ? 0.55 : 0.5);
      const X = S.x + S.w / 2, Y = S.y + S.h / 2;
      // le saut entre 0,5 et 2,9 s (kinda-ecran : 3 à 6 s d'un cycle de 9 s)
      const warp = E.inOut(fen(t, 0.5, 1.9)) * (1 - E.out(fen(t, 2.1, 2.9)));
      const vit = 0.25 + warp * 2.2;
      const avance = t * 0.25 + E.inOut(fen(t, 0.5, 2.9)) * 1.6;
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
        if (proche > 0.85 && warp < 0.3 && k % 5 === 0) etoile(ctx, x, y, 4 + proche * 6, P.doux, t * 2 + k);
      }
      // Le grand : petit et respirant, puis arrive en grand sur le saut.
      const arrive = E.back(fen(t, 2.0, 2.8));
      const s = 0.35 + arrive * 0.65 - warp * 0.25;
      const flash = clamp(1 - Math.abs(t - 2.0) * 4);
      if (flash > 0) { ctx.fillStyle = P.doux; ctx.globalAlpha = flash * 0.6; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
      const g = bloc(sc.grand, S.w, S.h * 0.8, 8);
      const c = calque(0);
      c.clearRect(0, 0, W, H);
      const lt = lettres(g, Math.round(X), Math.round(Y - g.h / 2));
      lt.forEach((L, i) => { if (L.c !== ' ') textePixel(c, L.c, L.x, L.y + Math.round(Math.sin(t * 2 - i) * 1.5 * (1 - arrive * 0.6)), P.logo, g.s); });
      const k = Math.max(0.05, s);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.translate(X, Y); ctx.scale(k, k); ctx.translate(-X, -Y);
      ctx.drawImage(c.canvas, 0, 0);
      ctx.restore();
      const p = petitBloc(ctx, sc.petit, { w: T.w * 0.94, h: T.h * 0.9 }, Math.max(12, g.s * 4));
      petitDessin(ctx, p, Math.round(T.x + T.w / 2), Math.round(T.y + (T.h - p.h) / 2), t, 2.8);
    },
  };
}

// gestes : Tempo (mascotte.js) : tout bat à 124 BPM (sans micro) : cadre sur le premier temps, égaliseur
// en blocs en bas ; les lettres du grand s'écrasent sur chaque temps et une vague les fait sauter tous
// les quatre temps ; l'étoile tourne au temps. Les cinq gestes arrivent en étiquettes (infos.js), un par
// temps, celle du temps en cours sur le rose ; le petit se surligne.
function tempo(sc) {
  const LISTE = (sc.liste?.length ? sc.liste : []).map((x) => String(x).toUpperCase());
  return {
    id: sc.id, ecran: 'tempo+actus', duree: 9, pose: 3.5,
    dessin(ctx, t, { W, H }) {
      const bpm = 124;
      const beats = (t * bpm) / 60;
      const ph = beats % 1;
      const n = Math.floor(beats);
      const kick = Math.exp(-ph * 7);
      ctx.fillStyle = P.fond;
      ctx.fillRect(0, 0, W, H);
      const Z = zone(W, H);
      // Cadre qui s'allume sur le premier temps de chaque mesure (autour de la zone : les joints mordent le bord).
      if (n % 4 === 0) {
        ctx.strokeStyle = P.accent;
        ctx.globalAlpha = Math.exp(-ph * 4);
        ctx.lineWidth = 3;
        ctx.strokeRect(1.5, Z.y - 1.5, W - 3, Z.h + 3);
        ctx.globalAlpha = 1;
      }
      // Égaliseur : 32 barres en bas de la zone, en blocs de 2 pixels comme un vu-mètre.
      const nb = 32, bw = W / nb, he = Math.round(Z.h * 0.24), base = Z.y + Z.h;
      for (let k = 0; k < nb; k++) {
        const v = clamp((0.35 + 0.35 * Math.sin(t * 3 + k * 0.7) * Math.sin(t * 1.3 + k * 0.3)) * (0.5 + kick * 0.8) * (1 - (k / nb) * 0.5));
        const hb = Math.round((v * he) / 3) * 3;
        for (let y = 0; y < hb; y += 3) {
          ctx.fillStyle = y > he * 0.7 ? P.eclat : y > he * 0.35 ? P.logo : P.accent;
          ctx.fillRect(Math.round(k * bw + 1), base - 2 - y, Math.ceil(bw - 2), 2);
        }
      }
      // en haut à gauche (kinda-ecran : à droite, où l'étoile du grand passe ici)
      textePixel(ctx, `${bpm} BPM`, Z.x, Z.y, P.accent);
      // le grand, l'étoile au bout
      const R = { x: Z.x, y: Z.y + 10, w: Z.w, h: Z.h - he - 10 };
      const g = bloc(sc.grand, R.w * 0.84, R.h * 0.36, 5);
      const pe = Math.round(clamp(R.h * 0.075, 9, 15));
      const lignesE = [];
      let cur = [], wl = 0;
      LISTE.forEach((m) => {
        const w = Math.ceil(mesure(ctx, m, pe, 700)) + pe;
        if (cur.length && wl + w > R.w) { lignesE.push({ mots: cur, w: wl - 4 }); cur = []; wl = 0; }
        cur.push({ m, w }); wl += w + 4;
      });
      if (cur.length) lignesE.push({ mots: cur, w: wl - 4 });
      const hE = lignesE.length * (Math.ceil(pe * 1.45) + 4);
      const p = petitBloc(ctx, sc.petit, { w: R.w * 0.94, h: R.h - g.h - hE - 12 }, Math.max(10, g.s * 3 + 2));
      const total = g.h + 6 + hE + 6 + p.h;
      let y = Math.round(R.y + (R.h - total) / 2);
      const cx = Math.round(R.x + R.w / 2);
      const vague = n % 4 === 0 ? ph : 1;
      const lt = lettres(g, cx, y);
      lt.forEach((L) => {
        if (L.c === ' ') return;
        const saut = Math.sin(clamp((vague - L.k * 0.08) * 3) * Math.PI);
        lettre(ctx, L, g.s, P.logo, { sy: 1 - kick * 0.16 + saut * 0.08, sx: 1 + kick * 0.1, dy: -saut * 3 * g.s });
      });
      const der = lt.filter((L) => L.c !== ' ').at(-1);
      if (der) {
        const hs = 7 * g.s * 1.1, ex = Math.min(der.x + largeurPixel(der.c, g.s) + hs, W - hs / 2), ey = der.y - hs * 0.35;
        etoile(ctx, ex, ey, hs * (1 + kick * 0.4), P.doux, n * (Math.PI / 5) * 0.5 + kick * 0.3);
        gerbe(ctx, ex, ey, ph * 0.6, { n: 10, vitesse: 50 * (hs / 20), couleur: P.doux, vie: 0.6, graine: n });
      }
      y += g.h + 6;
      // les étiquettes, une par temps
      let i = 0;
      lignesE.forEach((ln) => {
        let x = Math.round(cx - ln.w / 2);
        ln.mots.forEach(({ m, w }) => {
          const e = E.back(fen(beats, 1 + i, 1.5 + i));
          if (e > 0) {
            const on = n >= 1 + i && (n - 1) % LISTE.length === i;
            ctx.save(); ctx.translate(x + w / 2, y + pe * 0.72); ctx.scale(e, e);
            etiquette(ctx, m, 0, -pe * 0.72, { px: pe, fond: on ? P.logo : P.accent, couleur: on ? P.surLogo : P.surAccent, align: 'center' });
            ctx.restore();
          }
          x += w + 4; i++;
        });
        y += Math.ceil(pe * 1.45) + 4;
      });
      y += 2;
      petitDessin(ctx, p, cx, y, t, 2.6);
    },
  };
}

// payant : Licorne (mascotte.js) : la licorne-pégase traverse l'écran en volant, laisse une traînée
// d'étoiles ; chaque lettre du grand saute quand elle passe au-dessus. Le petit se surligne dessous.
function licorne(sc) {
  return {
    id: sc.id, ecran: 'licorne', duree: 7.5, pose: 2.4,
    dessin(ctx, t, { W, H }) {
      ctx.fillStyle = P.fond;
      ctx.fillRect(0, 0, W, H);
      poussiere(ctx, t, W, H, P.ombre, 34, 3);
      const Z = zone(W, H), [S, T] = partage(Z, paysage(Z) ? 0.62 : 0.55);
      const hl = Math.round(Math.min(S.h * 0.42, S.w * 0.3)), m = hl * 1.4;
      const traj = (tt) => {
        const u = (tt - 0.3) / 4.6; // traversée en 4,6 s (kinda-ecran : 6,5 s sur 9)
        return { x: -m + u * (W + 2 * m), y: S.y + hl * 0.5 + Math.sin(tt * 2.6) * hl * 0.2, u };
      };
      // Traînée : positions passées, étoiles qui tombent et s'éteignent.
      const q = hl / 43;
      for (let k = 1; k < 26; k++) {
        const tt = t - k * 0.06;
        if (tt < 0) break;
        const p = traj(tt);
        if (p.u > 1 || p.u < 0) continue;
        const f = 1 - k / 26;
        const y = p.y + (8 + k * 0.5) * q;
        if (k % 4 === 0) etoile(ctx, p.x - 14 * q, y, (3 + f * 4) * q, k % 8 ? P.doux : P.accent, tt * 3);
        else if (hasard(k + Math.floor(tt * 10)) < f) point(ctx, p.x - 14 * q + (hasard(k) - 0.5) * 6 * q, y, P.doux);
      }
      const p = traj(t);
      const zg = { x: S.x, y: S.y + hl, w: S.w, h: S.h - hl };
      const g = bloc(sc.grand, zg.w, zg.h * 0.9, 8);
      const lt = lettres(g, Math.round(zg.x + zg.w / 2), Math.round(zg.y + (zg.h - g.h) / 2 + g.s));
      lt.forEach((L) => {
        if (L.c === ' ') return;
        const lx = L.x + largeurPixel(L.c, g.s) / 2;
        const b = p.u >= 0 && p.u <= 1 ? bosse(p.x - lx - 10 * q, 26 * q * 1.4) : 0;
        lettre(ctx, L, g.s, P.logo, { dy: -b * 10 * q, sy: 1 + b * 0.12, sx: 1 - b * 0.08, rot: b * 0.15 * (L.k % 2 ? 1 : -1) });
      });
      if (p.u >= 0 && p.u <= 1) {
        // Battement d'ailes simulé : écrasement vertical rapide.
        const bat = Math.sin(t * 14);
        forme(ctx, 'licorne-pleine', { cx: p.x, cy: p.y, h: hl, sy: 1 + bat * 0.07, sx: 1 - bat * 0.03, rot: Math.sin(t * 2.6 + 1) * 0.12, couleur: P.eclat });
      }
      const pp = petitBloc(ctx, sc.petit, { w: T.w * 0.94, h: T.h * 0.9 }, Math.max(12, g.s * 4));
      petitDessin(ctx, pp, Math.round(T.x + T.w / 2), Math.round(T.y + (T.h - pp.h) / 2), t, 1.0);
    },
  };
}

// plugin : Mini Lilt lui-même (lilt-n3.js, dessiné par moteur.js dans sa fenêtre de 456 x 352), réduit
// sur la grille de LED à pleine finesse (fin : ecran.js le dessine sans le calque de kinda-ecran) :
// chaque LED prend la couleur moyenne de ce qu'elle couvre. Il vit (démo automatique). Il reste jusqu'au
// clic (ou ~12 s) : ecran.js le dissout alors en trame vers la scène suivante.
// Portrait (WEB-040) : seule la rangée Voice + Texture (y 44 à 192), coupée en deux avant le losange de
// TEXTURE (x 243) et empilée (Voice dessus, Texture dessous), à peu près 2x plus grande.
const RANGEE = { y: 44, h: 148, voix: [0, 242], texture: [238, 456] };
function plugin(fenetre) {
  return {
    id: 'plugin', ecran: 'plugin', duree: 12, plugin: true, fin: true,
    dessin(ctx, t, { W, H, place }) {
      ctx.fillStyle = P.fond;
      ctx.fillRect(0, 0, W, H);
      poussiere(ctx, t, W, H, P.ombre, Math.round((W * H) / 300), 4);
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
const ECART_INDICE = 6; // LED entre le joint et le pied des lettres : le cadre du focus passe dessous
export function indice(ctx, txt, W, H, joint) {
  if (!txt) return null;
  const b = bloc(txt, W - 6, INDICE, 1), cx = Math.round(W / 2), y = H - joint - ECART_INDICE - INDICE, x = Math.round(cx - b.w / 2);
  ctx.fillStyle = P.fond; ctx.fillRect(x - 2, y, b.w + 4, b.h + 1);
  ecrire(ctx, b, cx, y, P.doux);
  return { x, y, w: b.w, h: b.h };
}
export const reserveIndice = (joint) => joint + ECART_INDICE + INDICE + 4;

// Mouvement réduit : une affiche fixe : le logo KINDA posé (l'étoile comprise), le nom puis la gamme.
export function affiche(textes) {
  const [a, b] = [textes.scenes.find((s) => s.id === 'nom') || textes.scenes[0], textes.scenes.find((s) => s.id === 'gamme') || textes.scenes[1]];
  return {
    id: 'affiche', ecran: 'affiche', duree: Infinity, pose: 0,
    dessin(ctx, t, { W, H }) {
      ctx.fillStyle = P.fond;
      ctx.fillRect(0, 0, W, H);
      const Z = zone(W, H), [S, T] = partage(Z, paysage(Z) ? 0.34 : 0.3);
      const h = Math.round(Math.min(S.h * 0.8, (S.w * 0.8) / ratioLogo()));
      logo(ctx, { cx: Math.round(S.x + S.w / 2), cy: Math.round(S.y + S.h / 2), h, couleur: P.logo });
      const ga = bloc(a.grand, T.w, T.h * 0.34, 4), s2 = Math.max(1, Math.floor(ga.s / 2));
      const pa = bloc(a.petit, T.w * 0.94, T.h * 0.14, s2);
      const gb = bloc(b.grand, T.w * 0.8, T.h * 0.24, ga.s);
      const pb = bloc(b.petit, T.w * 0.94, T.h * 0.14, s2);
      const e1 = Math.max(3, ga.s * 2), e2 = Math.max(6, ga.s * 5), e3 = Math.max(3, gb.s * 2);
      const total = ga.h + e1 + pa.h + e2 + gb.h + e3 + pb.h;
      const cx = Math.round(T.x + T.w / 2);
      let y = Math.round(T.y + (T.h - total) / 2);
      ecrire(ctx, ga, cx, y, P.logo); y += ga.h + e1;
      ecrire(ctx, pa, cx, y, P.doux); y += pa.h + e2;
      ecrire(ctx, gb, cx, y, P.logo); y += gb.h + e3;
      ecrire(ctx, pb, cx, y, P.doux);
    },
  };
}

const FAITES = { nom: apparition, but: actus, gamme: motif, premier: hyperespace, gestes: tempo, payant: licorne };
// La boucle : les scènes de site.json dans leur ordre, le plugin glissé en deuxième, juste après le nom
// (WEB-040 : il se voit tout de suite). Une scène inconnue de site.json prend l'Apparition.
export function scenes(textes, fenetre) {
  const tous = textes.scenes.map((s) => s.grand);
  const liste = textes.scenes.map((sc) => (FAITES[sc.id] || apparition)(sc, tous));
  liste.splice(1, 0, plugin(fenetre));
  return liste;
}
