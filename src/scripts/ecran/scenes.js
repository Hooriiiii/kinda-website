// Scènes Kinda Plugin pour l'écran LED du bloc #lilt (WEB-039), écrites dans le style de kinda-ecran
// (Théo) : une scène = { id, duree, dessin(ctx, t, env) }, dessinée en pixels logiques (1 = 1 LED) sur
// TOUTE la grille de l'écran (env.W x env.H) : le bloc entier est l'écran.
// Repris de kinda-ecran : Apparition (src/scenes/logo.js : chute, rebond, écrasement, étoile en
// ressort, gerbes), Tempo (src/scenes/mascotte.js : 124 BPM, égaliseur en blocs ; sans micro), la
// poussière d'étoiles, le fondu en trame de Bayer. Les textes viennent de site.json
// (lilt.ecran.scenes : { id, grand, petit, liste? }) ; chaque scène a son geste :
//   nom : les lettres tombent et rebondissent ; but : tapé puis surligné ; gamme : le logo KINDA tombe
//   lettre par lettre et « mini » se pose (le logo de la gamme) ; premier : allumé en trame sur le tempo ;
//   plugin (en deuxième) : Mini Lilt lui-même, passé par les LED ; gestes : les cinq réglages animés ; payant : vague.
// Couleurs : seulement les rôles du thème « nuit » (P) ; le texte sur le rose est prune (charte).
import { P, C, E, fen, clamp, hasard, logo, positionsLettres, ratioLogo, etoile, eclat, point, textePixel, largeurPixel, bayer } from './kit.js';
import { MINI } from '../lilt/lilt-n3.js';

let MINI_P = null;
function mini(ctx, x, y, h, couleur) {
  MINI_P ??= new Path2D(MINI);
  const k = h / 34.36;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = couleur; ctx.fill(MINI_P); ctx.restore();
}

// Gerbe d'étincelles sans état (kinda-ecran logo.js).
function gerbe(ctx, x, y, age, { n = 18, vitesse = 60, couleur, couleur2, gravite = 40, vie: duree = 1.1, graine = 0 }) {
  if (age < 0 || age > duree) return;
  for (let k = 0; k < n; k++) {
    const a = hasard(k + graine) * Math.PI * 2;
    const v = vitesse * (0.4 + hasard(k * 3 + graine) * 0.8);
    const px = x + Math.cos(a) * v * age;
    const py = y + Math.sin(a) * v * age + gravite * age * age;
    const f = 1 - age / duree;
    if (hasard(k * 7 + graine) > f) continue;
    if (k % 3 === 0) eclat(ctx, px, py, f > 0.5 ? 2 : 1, couleur2 || couleur);
    else point(ctx, px, py, couleur);
  }
}
// Poussière d'étoiles qui monte doucement (kinda-ecran logo.js), sur toute la grille.
export function poussiere(ctx, t, W, H, couleur, n = 40, vitesse = 6) {
  for (let k = 0; k < n; k++) {
    const x = (hasard(k) * W + Math.sin(t * 0.5 + k) * 4 + W) % W;
    const y = (((hasard(k + 99) * H - t * vitesse * (0.5 + hasard(k + 7))) % H) + H) % H;
    const tw = Math.sin(t * 3 + k * 2.1);
    if (tw > 0.75) eclat(ctx, x, y, 1, couleur);
    else if (tw > -0.3) point(ctx, x, y, couleur);
  }
}

// ---- Mise en page du texte pixel ----
// Une ligne : 3 rangées d'accent, 7 de lettre, 2 d'écart. Un bloc = le texte coupé aux espaces en
// lignes, à la plus grande taille entière s (au plus max) qui tient dans w x h.
const LIGNE = 12;
export function bloc(txt, w, h, max = 16) {
  const mots = String(txt || '').trim().split(/\s+/).filter(Boolean);
  let s = Math.max(1, max);
  for (; s >= 1; s--) {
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
    const y = y0 + (i * LIGNE + 3) * b.s;
    for (const c of l) {
      out.push({ c, x, y, k: c === ' ' ? -1 : k++ });
      x += largeurPixel(c, b.s) + b.s;
    }
  });
  return out;
}
// Écrit un bloc ; n = nombre de caractères visibles (frappe), coul(lettre) = couleur ou null (cachée).
function ecrire(ctx, b, cx, y0, couleur, n = Infinity) {
  let vu = 0;
  for (const L of lettres(b, cx, y0)) {
    if (vu++ >= n) return L;
    if (L.c !== ' ') textePixel(ctx, L.c, L.x, L.y, couleur, b.s);
  }
  return null;
}
// Curseur de frappe après le dernier caractère tapé.
function curseur(ctx, b, cx, y0, n, t) {
  if (Math.sin(t * 18) <= 0) return;
  const ls = lettres(b, cx, y0);
  const L = ls[Math.min(n, ls.length - 1)];
  if (!L) return;
  const x = n < ls.length ? L.x : L.x + largeurPixel(L.c, b.s) + b.s;
  ctx.fillStyle = P.logo; ctx.fillRect(x, L.y, b.s, 7 * b.s);
}
// Apparition en trame : seuls les pixels dont le seuil de Bayer est sous p restent allumés.
function tramer(ctx, x, y, w, h, p) {
  if (p >= 1) return;
  ctx.fillStyle = P.fond;
  for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) if (bayer(xx, yy) > p) ctx.fillRect(xx, yy, 1, 1);
}
const nb = (b) => b.lignes.join(' ').length;

// La zone du texte : la grille moins une marge (les joints tramés du bloc mordent sur les bords haut et
// bas) et moins la ligne de l'invitation en bas (WEB-040, indice()) ; fonds, poussière, égaliseur et
// cadre prennent toute la grille. bas : les rangées réservées sous la zone (ecran.js, selon le joint).
let bas = 0;
export const reserver = (rangs) => { bas = rangs; };
export function zone(W, H) {
  const mx = Math.max(3, Math.round(W * 0.05)), my = Math.max(3, Math.round(H * 0.085));
  return { x: mx, y: my, w: W - 2 * mx, h: H - my - Math.max(my, bas) };
}
// L'invitation à passer (WEB-040) : petite, fixe, sous la zone, sur toutes les scènes ; rend sa place.
const INDICE = 10; // une ligne de texte pixel à la taille 1 (accents compris)
const ECART_INDICE = 6; // LED entre le joint et le pied des lettres : le cadre du focus passe dessous
export function indice(ctx, txt, W, H, joint) {
  if (!txt) return null;
  const b = bloc(txt, W - 6, INDICE, 1), cx = Math.round(W / 2), y = H - joint - ECART_INDICE - INDICE, x = Math.round(cx - b.w / 2);
  // une plaque de fond sous le texte : l'égaliseur de « premier » ou la poussière ne le brouillent pas
  ctx.fillStyle = P.fond; ctx.fillRect(x - 2, y, b.w + 4, b.h + 1);
  ecrire(ctx, b, cx, y, P.doux);
  return { x, y, w: b.w, h: b.h };
}
export const reserveIndice = (joint) => joint + ECART_INDICE + INDICE + 4;
// Grand texte + petit texte : le grand le plus gros possible sur part de la hauteur, le petit au plus
// à la moitié de sa taille ; les deux centrés ensemble.
function paire(sc, Z, part = 0.62, haut = 0) {
  const g = bloc(sc.grand, Z.w, Z.h * part - haut);
  const p = bloc(sc.petit, Z.w * 0.9, Z.h * 0.24, Math.max(1, Math.floor(g.s / 2)));
  const ecart = Math.max(4, g.s * 3);
  const total = haut + g.h + ecart + p.h;
  const y0 = Math.round(Z.y + (Z.h - total) / 2) + haut;
  return { g, p, yg: y0, yp: y0 + g.h + ecart, cx: Math.round(Z.x + Z.w / 2) };
}

// ---- Les scènes ----

// nom : les lettres tombent une à une, rebondissent, s'écrasent ; le petit texte se tape dessous.
function nom(sc) {
  return {
    id: sc.id, duree: 6.5,
    dessin(ctx, t, { W, H }) {
      const Z = zone(W, H), L = paire(sc, Z);
      for (const l of lettres(L.g, L.cx, L.yg)) {
        if (l.c === ' ') continue;
        const t0 = 0.15 + l.k * 0.08, u = fen(t, t0, t0 + 0.9);
        if (u <= 0) continue;
        const dy = -(1 - E.bounce(u)) * (l.y + 7 * L.g.s);
        const choc = u > 0.36 && u < 0.62 ? Math.sin(((u - 0.36) / 0.26) * Math.PI) * 0.3 : 0;
        const h = Math.max(1, Math.round(7 * L.g.s * (1 - choc)));
        // écrasement : la lettre dessinée plus basse et plus courte, posée sur sa ligne
        ctx.save();
        ctx.translate(l.x, l.y + dy + 7 * L.g.s);
        ctx.scale(1 + choc * 0.6, h / (7 * L.g.s));
        textePixel(ctx, l.c, 0, -7 * L.g.s, l.k % 4 === 3 ? P.doux : P.logo, L.g.s);
        ctx.restore();
        gerbe(ctx, l.x + 3 * L.g.s, l.y + 7 * L.g.s, t - (t0 + 0.33), { n: 6, vitesse: 10 + 4 * L.g.s, gravite: 50, vie: 0.5, couleur: P.accent, graine: l.k * 5 });
      }
      const tp = 0.15 + nb(L.g) * 0.08 + 0.7, n = Math.floor(Math.max(0, t - tp) / 0.04);
      if (t > tp) { ecrire(ctx, L.p, L.cx, L.yp, P.doux, n); if (n < nb(L.p)) curseur(ctx, L.p, L.cx, L.yp, n, t); }
    },
  };
}

// but : le grand se tape, puis la plaque rose le surligne ligne par ligne (lettres en prune) ;
// le petit s'allume en trame.
function but(sc) {
  return {
    id: sc.id, duree: 6.5,
    dessin(ctx, t, { W, H }) {
      const Z = zone(W, H), L = paire(sc, Z), g = L.g, s = g.s;
      const n = Math.floor(fen(t, 0.2, 0.2 + nb(g) * 0.06) * nb(g) + 0.001);
      const plaque = E.inOut(fen(t, 0.5 + nb(g) * 0.06, 1.2 + nb(g) * 0.06));
      ecrire(ctx, g, L.cx, L.yg, P.texte, n);
      if (plaque > 0) g.lignes.forEach((l, i) => {
        const w = largeurPixel(l, s), x0 = Math.round(L.cx - w / 2) - 2 * s, y = L.yg + (i * LIGNE + 2) * s;
        const xp = Math.round((w + 4 * s) * plaque);
        ctx.fillStyle = P.logo; ctx.fillRect(x0, y, xp, 9 * s);
        ctx.save(); ctx.beginPath(); ctx.rect(x0, y, xp, 9 * s); ctx.clip();
        textePixel(ctx, l, x0 + 2 * s, y + s, C.prune, s);
        ctx.restore();
      });
      if (n < nb(g)) curseur(ctx, g, L.cx, L.yg, n, t);
      const u = fen(t, 1.4 + nb(g) * 0.06, 2.2 + nb(g) * 0.06);
      if (u > 0) {
        ecrire(ctx, L.p, L.cx, L.yp, P.doux);
        tramer(ctx, L.cx - (L.p.w >> 1) - 1, L.yp, L.p.w + 2, L.p.h + 1, u);
      }
    },
  };
}

// gamme : le logo KINDA tombe lettre par lettre, l'étoile en ressort, « mini » glisse en exposant (le
// logo de la gamme Kinda Mini) ; le petit se tape dessous. Si le grand n'est pas « KINDA MINI », la
// chute de lettres de nom().
function gamme(sc) {
  if (String(sc.grand).trim().toUpperCase() !== 'KINDA MINI') return { ...nom(sc), id: sc.id };
  return {
    id: sc.id, duree: 7,
    dessin(ctx, t, { W, H }) {
      const Z = zone(W, H);
      // « mini » dépasse à droite du logo d'environ 0,55 h : le tout tient dans 90 % de la largeur
      const h = Math.round(Math.min(Z.h * 0.5, (Z.w * 0.9) / (ratioLogo() + 0.55)));
      const lw = h * ratioLogo();
      const p = bloc(sc.petit, Z.w * 0.9, Z.h * 0.22, Math.max(1, Math.floor(h / 28)));
      const ecart = Math.max(6, Math.round(h * 0.22));
      const total = h + ecart + p.h;
      const cx = Math.round(Z.x + Z.w / 2 - h * 0.27), cy = Math.round(Z.y + (Z.h - total) / 2 + h / 2);
      const pos = positionsLettres();
      logo(ctx, {
        cx, cy, h, couleur: P.logo,
        lettre: (i) => {
          if (i === 5) {
            const u = fen(t, 1.5, 2.6);
            if (u <= 0) return { cache: true };
            const s = E.elastic(u);
            return { sx: s, sy: s, rot: (1 - E.out(u)) * -Math.PI * 3 + Math.sin(t * 2) * 0.08 };
          }
          const t0 = 0.2 + i * 0.13, u = fen(t, t0, t0 + 1.0);
          if (u <= 0) return { cache: true };
          const dy = -(1 - E.bounce(u)) * H;
          const choc = u > 0.36 && u < 0.62 ? Math.sin(((u - 0.36) / 0.26) * Math.PI) * 0.28 : 0;
          return { dy, sy: 1 - choc, sx: 1 + choc * 0.7, pivot: 'sol', rot: Math.sin(t * 1.7 + i) * 0.02 };
        },
      });
      // « mini » en exposant, comme dans le logo de la gamme ; il glisse depuis la droite.
      const um = E.back(fen(t, 2.4, 3.0));
      if (um > 0) mini(ctx, cx - lw / 2 + (251.781 * h) / 116 + (1 - um) * 12, cy - h / 2 + (23.641 * h) / 116, (34.36 * h) / 116, P.doux);
      const st = pos[5];
      gerbe(ctx, cx + st.x * h, cy + st.y * h, t - 1.95, { n: 26, vitesse: 20 + h * 0.6, couleur: P.doux, couleur2: P.eclat, graine: 3 });
      for (let i = 0; i < 5; i++) gerbe(ctx, cx + pos[i].x * h, cy + h * 0.45, t - (0.56 + i * 0.13), { n: 8, vitesse: 12 + h * 0.25, gravite: 60, vie: 0.5, couleur: P.accent, graine: i * 11 });
      const yp = cy + h / 2 + ecart, n = Math.floor(Math.max(0, t - 3.1) / 0.04);
      if (t > 3.1) { ecrire(ctx, p, Math.round(Z.x + Z.w / 2), Math.round(yp), P.doux, n); if (n < nb(p)) curseur(ctx, p, Math.round(Z.x + Z.w / 2), Math.round(yp), n, t); }
    },
  };
}

// premier : tout bat à 124 BPM (kinda-ecran mascotte.js, sans micro) : égaliseur en blocs sur toute la
// largeur en bas, le grand s'allume en trame, un cadre sur chaque premier temps ; le petit se tape.
function premier(sc) {
  return {
    id: sc.id, duree: 6.5,
    dessin(ctx, t, { W, H }) {
      const Z = zone(W, H);
      const beats = (t * 124) / 60, ph = beats % 1, nbt = Math.floor(beats), kick = Math.exp(-ph * 7);
      const hEq = Math.round(H * 0.28), nbB = Math.max(16, Math.round(W / 8)), bw = W / nbB;
      for (let k = 0; k < nbB; k++) {
        const v = clamp((0.35 + 0.35 * Math.sin(t * 3 + k * 0.7) * Math.sin(t * 1.3 + k * 0.3)) * (0.5 + kick * 0.8));
        const hb = Math.round((v * hEq) / 3) * 3;
        for (let y = 0; y < hb; y += 3) {
          ctx.fillStyle = y > hEq * 0.7 ? P.eclat : y > hEq * 0.35 ? P.logo : P.accent;
          ctx.fillRect(Math.round(k * bw + 1), H - 2 - y, Math.max(1, Math.ceil(bw - 2)), 2);
        }
      }
      if (nbt % 4 === 0 && t > 0.5) {
        ctx.strokeStyle = P.accent; ctx.globalAlpha = Math.exp(-ph * 4); ctx.lineWidth = 2;
        ctx.strokeRect(1, 1, W - 2, H - 2); ctx.globalAlpha = 1;
      }
      const L = paire(sc, { ...Z, h: Z.h - hEq * 0.6 });
      const u = fen(t, 0.2, 1.4);
      ecrire(ctx, L.g, L.cx, L.yg, P.logo);
      // sur le temps, le grand saute d'une LED
      if (u >= 1 && kick > 0.6) { ctx.fillStyle = P.fond; ctx.fillRect(Z.x, L.yg - 1, Z.w, 1); }
      tramer(ctx, Math.round(L.cx - L.g.w / 2) - 1, L.yg, L.g.w + 2, L.g.h + 1, u);
      const n = Math.floor(Math.max(0, t - 1.6) / 0.04);
      if (t > 1.6) { ecrire(ctx, L.p, L.cx, L.yp, P.doux, n); if (n < nb(L.p)) curseur(ctx, L.p, L.cx, L.yp, n, t); }
      textePixel(ctx, '124 BPM', Z.x + Z.w, Z.y, P.accent, 1, 'droite');
    },
  };
}

// gestes : le grand en haut, les cinq réglages un par un au milieu, chacun avec son geste (Pitch en
// escalier, Gloss qui brille, Halo dans un anneau, Wide qui s'écarte, Stutter qui coupe à 124 BPM),
// le petit en bas.
function gestes(sc) {
  const LISTE = (sc.liste && sc.liste.length ? sc.liste : ['PITCH', 'GLOSS', 'HALO', 'WIDE', 'STUTTER']).map((x) => String(x).toUpperCase());
  const per = 1.5;
  return {
    id: sc.id, duree: 0.6 + LISTE.length * per,
    dessin(ctx, t, { W, H }) {
      const Z = zone(W, H);
      const g = bloc(sc.grand, Z.w, Z.h * 0.16, 6);
      const p = bloc(sc.petit, Z.w * 0.9, Z.h * 0.16, Math.max(1, g.s - 1));
      const cx = Math.round(Z.x + Z.w / 2);
      const ng = Math.floor(fen(t, 0, 0.5) * nb(g) + 0.001);
      ecrire(ctx, g, cx, Z.y, P.doux, ng);
      ecrire(ctx, p, cx, Z.y + Z.h - p.h, P.doux, Math.floor(fen(t, 0.3, 1.2) * nb(p) + 0.001));
      // le geste au milieu, dans la place entre les deux
      const top = Z.y + g.h + 4, bas = Z.y + Z.h - p.h - 4, Hm = bas - top;
      const tg = Math.max(0, t - 0.4), k = Math.min(LISTE.length - 1, Math.floor(tg / per)), u = (tg - k * per) / per;
      const mot = LISTE[k];
      const plusLong = LISTE.reduce((a, b) => (largeurPixel(b) > largeurPixel(a) ? b : a));
      const s = clamp(Math.floor(Math.min((Z.w * 0.8) / largeurPixel(plusLong), (Hm * 0.55) / 7)), 1, 24);
      const h = 7 * s;
      const y = Math.round(top + (Hm - h) / 2);
      const entree = E.out(fen(u, 0, 0.18)), sortie = E.in(fen(u, 0.86, 1));
      const ls = mot.split('');
      let ecart = 0;
      if (mot === 'WIDE') ecart = Math.round(E.inOut(fen(u, 0.15, 0.6)) * 3 * s);
      const wMot = largeurPixel(mot, s) + ecart * (ls.length - 1);
      let x = Math.round(cx - wMot / 2);
      const dyE = Math.round((1 - entree) * (Hm / 2) + sortie * -(Hm / 2));
      ctx.save(); ctx.beginPath(); ctx.rect(0, top, W, Hm); ctx.clip();
      if (mot === 'HALO') {
        const r = E.out(fen(u, 0.1, 0.8)), rx = wMot / 2 + 4 * s + r * 10 * s, ry = h / 2 + 3 * s + r * 6 * s, cy = y + h / 2 + dyE;
        for (let yy = Math.floor(cy - ry - 3 * s); yy <= cy + ry + 3 * s; yy++) for (let xx = Math.floor(cx - rx - 3 * s); xx <= cx + rx + 3 * s; xx++) {
          const d = Math.hypot((xx - cx) / rx, (yy - cy) / ry);
          const it = (1 - Math.abs(d - 1) * 4) * (1 - r * 0.6);
          if (it > bayer(xx, yy)) point(ctx, xx, yy, d > 1 ? P.accent : P.logo);
        }
      }
      ls.forEach((c, i) => {
        let dy = dyE, coul = P.logo, montrer = true;
        if (mot === 'PITCH') dy -= Math.round(E.out(fen(u, 0.15 + i * 0.06, 0.4 + i * 0.06)) * (ls.length - i) * s);
        if (mot === 'STUTTER') {
          const pasS = Math.floor((t * 124 * 4) / 60);
          montrer = u < 0.2 || u > 0.8 || (pasS + i) % 3 !== 0;
          if ((pasS + i) % 5 === 0 && u > 0.2 && u < 0.8) coul = P.texte;
        }
        if (mot === 'GLOSS') coul = Math.sin(t * 6 - i) > 0.6 ? P.texte : P.logo;
        if (montrer) textePixel(ctx, c, x, y + dy, coul, s);
        x += largeurPixel(c, s) + s + ecart;
      });
      if (mot === 'GLOSS') for (let j = 0; j < 9; j++) {
        const ph = (t * 1.7 + j * 0.37) % 1;
        const ex = cx + (hasard(j + k * 7) - 0.5) * (wMot + 16 * s), ey = y + h / 2 + dyE + (hasard(j * 3 + 1) - 0.5) * (h + 10 * s);
        if (ph < 0.5) eclat(ctx, ex, ey, Math.max(1, Math.round(s * (ph < 0.25 ? 1 : 0.5))), P.eclat);
      }
      ctx.restore();
      // pagination : un point par geste (kinda-ecran actus)
      LISTE.forEach((_, j) => { ctx.fillStyle = j === k ? P.logo : P.ombre; ctx.fillRect(Math.round(cx - LISTE.length * 2.5 + j * 5), bas + 1, 3, 2); });
    },
  };
}

// payant : le grand ondule (une vague passe sur les lettres), une étoile tourne au-dessus ; le petit
// se tape dessous.
function payant(sc) {
  return {
    id: sc.id, duree: 6.5,
    dessin(ctx, t, { W, H }) {
      const Z = zone(W, H), L = paire(sc, Z, 0.56, 0), s = L.g.s;
      const ue = fen(t, 0.1, 0.9);
      for (const l of lettres(L.g, L.cx, L.yg)) {
        if (l.c === ' ') continue;
        const a = fen(ue * (nb(L.g) + 4) - l.k, 0, 4);
        if (a <= 0) continue;
        const vague = Math.sin(t * 4 - l.k * 0.55);
        const dy = Math.round(-(1 - E.back(a)) * 4 * s - Math.max(0, vague) * 1.5 * s);
        textePixel(ctx, l.c, l.x, l.y + dy, vague > 0.85 ? P.texte : P.logo, s);
      }
      const he = Math.round(Math.min(Z.h * 0.16, 10 * s)), ue2 = E.elastic(fen(t, 0.8, 1.8));
      const ex = Math.min(L.cx + L.g.w / 2 + he * 0.2, W - he * 0.6), ey = Math.max(L.yg - he * 0.2, Z.y + he * 0.5);
      if (ue2 > 0) etoile(ctx, ex, ey, he * ue2, P.doux, t * 1.5);
      gerbe(ctx, ex, ey, t - 1.0, { n: 20, vitesse: 18 + he, couleur: P.doux, couleur2: P.eclat, graine: 9 });
      const n = Math.floor(Math.max(0, t - 1.6) / 0.04);
      if (t > 1.6) { ecrire(ctx, L.p, L.cx, L.yp, P.doux, n); if (n < nb(L.p)) curseur(ctx, L.p, L.cx, L.yp, n, t); }
    },
  };
}

// plugin : Mini Lilt lui-même (lilt-n3.js, dessiné par moteur.js dans sa fenêtre de 456 x 352), réduit
// sur la grille de LED : chaque LED prend la couleur moyenne de ce qu'elle couvre, comme la maquette
// d'origine vue à travers le masque. Il vit (démo automatique). Il reste jusqu'au clic (ou ~12 s) :
// ecran.js le dissout alors en trame vers la scène suivante.
// Portrait (WEB-040) : la fenêtre entière y serait illisible ; seule la rangée Voice + Texture
// (y 44 à 192), coupée en deux avant le losange de TEXTURE (x 243) et empilée (Voice dessus, Texture
// dessous), à peu près 2x plus grande.
const RANGEE = { y: 44, h: 148, voix: [0, 242], texture: [238, 456] };
function plugin(fenetre) {
  return {
    id: 'plugin', duree: 12, plugin: true,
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
        // la place de la fenêtre entière à cette échelle (origine de Voice) ; dw : la largeur dessinée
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

// Mouvement réduit : une affiche fixe, le nom puis la gamme (grand + petit chacun).
export function affiche(textes) {
  const [a, b] = [textes.scenes.find((s) => s.id === 'nom') || textes.scenes[0], textes.scenes.find((s) => s.id === 'gamme') || textes.scenes[1]];
  return {
    id: 'affiche', duree: Infinity,
    dessin(ctx, t, { W, H }) {
      const Z = zone(W, H);
      const ga = bloc(a.grand, Z.w, Z.h * 0.34), s2 = Math.max(1, Math.floor(ga.s / 2));
      const pa = bloc(a.petit, Z.w * 0.9, Z.h * 0.12, s2);
      const gb = bloc(b.grand, Z.w * 0.8, Z.h * 0.2, Math.max(1, Math.round(ga.s * 0.6)));
      const pb = bloc(b.petit, Z.w * 0.9, Z.h * 0.12, s2);
      const e1 = Math.max(4, ga.s * 3), e2 = Math.max(8, ga.s * 7), e3 = Math.max(4, gb.s * 3);
      const total = ga.h + e1 + pa.h + e2 + gb.h + e3 + pb.h;
      const cx = Math.round(Z.x + Z.w / 2);
      let y = Math.round(Z.y + (Z.h - total) / 2);
      ecrire(ctx, ga, cx, y, P.logo); y += ga.h + e1;
      ecrire(ctx, pa, cx, y, P.doux); y += pa.h + e2;
      ecrire(ctx, gb, cx, y, P.logo); y += gb.h + e3;
      ecrire(ctx, pb, cx, y, P.doux);
    },
  };
}

const FAITES = { nom, but, gamme, premier, gestes, payant };
// La boucle : les scènes de site.json dans leur ordre, le plugin glissé en deuxième, juste après le nom
// (WEB-040 : il se voit tout de suite).
export function scenes(textes, fenetre) {
  const liste = textes.scenes.map((sc) => (FAITES[sc.id] || nom)(sc));
  liste.splice(1, 0, plugin(fenetre));
  return liste;
}
