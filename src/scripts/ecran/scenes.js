// Scènes Mini Lilt pour l'écran LED du site KINDA (WEB-035), écrites dans le style de kinda-ecran
// (Théo) : une scène = { id, nom, duree, dessin(ctx, t, env) }, dessinée en pixels logiques (1 = 1 LED)
// dans la bande de titre de l'écran (env.W x env.H, déjà décalée et découpée par ecran.js).
// Repris de kinda-ecran : Apparition (src/scenes/logo.js : chute, rebond, écrasement, étoile en
// ressort, gerbes), Tempo (src/scenes/mascotte.js : 124 BPM, égaliseur en blocs, cadre sur le premier
// temps ; sans micro), le bandeau défilant d'Actus (src/scenes/infos.js), la poussière d'étoiles.
// Nouvelles : Titre (MINI LILT tapé puis surligné) et Gestes (Pitch, Gloss, Halo, Wide, Stutter).
// Couleurs : seulement les rôles du thème « nuit » (P) ; le texte sur le rose est prune (charte).
import { P, C, E, fen, clamp, hasard, logo, positionsLettres, ratioLogo, etoile, eclat, point, textePixel, largeurPixel, bayer } from './kit.js';

// Tracé « mini » du logo du plugin (repris de lilt-n3.js, même tracé que l'en-tête de Mini Lilt).
import { MINI } from '../lilt/lilt-n3.js';
let MINI_P = null;
function mini(ctx, x, y, h, couleur) {
  MINI_P ??= new Path2D(MINI);
  const k = h / 34.36;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = couleur; ctx.fill(MINI_P); ctx.restore();
}

// Gerbe d'étincelles sans état (kinda-ecran logo.js).
export function gerbe(ctx, x, y, age, { n = 18, vitesse = 60, couleur, couleur2, gravite = 40, vie: duree = 1.1, graine = 0 }) {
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
// Poussière d'étoiles qui monte doucement (kinda-ecran logo.js), dans un rectangle.
export function poussiere(ctx, t, x0, y0, W, H, couleur, n = 40, vitesse = 6, eviter = null) {
  for (let k = 0; k < n; k++) {
    const x = x0 + ((hasard(k) * W + Math.sin(t * 0.5 + k) * 4 + W) % W);
    const y = y0 + ((((hasard(k + 99) * H - t * vitesse * (0.5 + hasard(k + 7))) % H) + H) % H);
    if (eviter && eviter.some((z) => x >= z.x - 1 && x <= z.x + z.w && y >= z.y - 1 && y <= z.y + z.h)) continue;
    const tw = Math.sin(t * 3 + k * 2.1);
    if (tw > 0.75) eclat(ctx, x, y, 1, couleur);
    else if (tw > -0.3) point(ctx, x, y, couleur);
  }
}

// Taille de la police pixel pour qu'un texte tienne dans une largeur et une hauteur données.
const taillePour = (txt, W, H, max = 6) => clamp(Math.floor(Math.min((W * 0.88) / largeurPixel(txt), H / 7)), 1, max);

// 1. Apparition : le logo KINDA tombe lettre par lettre, « mini » se pose, LILT s'écrit dessous.
export const apparition = {
  id: 'apparition',
  nom: 'Apparition',
  duree: 6.5,
  dessin(ctx, t, { W, H }) {
    const sL = Math.max(1, Math.floor(H / 22));
    const h = Math.min(H - 7 * sL - 6, (W * 0.62) / ratioLogo());
    const lw = h * ratioLogo(), total = h + 3 + 7 * sL;
    const cx = W / 2 - h * 0.12, cy = (H - total) / 2 + h / 2;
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
        const t0 = 0.2 + i * 0.13;
        const u = fen(t, t0, t0 + 1.0);
        if (u <= 0) return { cache: true };
        const dy = -(1 - E.bounce(u)) * H;
        const choc = u > 0.36 && u < 0.62 ? Math.sin(((u - 0.36) / 0.26) * Math.PI) * 0.28 : 0;
        return { dy, sy: 1 - choc, sx: 1 + choc * 0.7, pivot: 'sol', rot: Math.sin(t * 1.7 + i) * 0.02 };
      },
    });
    // « mini » en exposant, comme dans l'en-tête du plugin ; il glisse depuis la droite.
    // (même placement que l'en-tête de lilt-n3.js : origine à 251,8 et 23,6 unités de 1/116 de h)
    const um = E.back(fen(t, 2.4, 3.0));
    if (um > 0) mini(ctx, cx - lw / 2 + (251.781 * h) / 116 + (1 - um) * 12, cy - h / 2 + (23.641 * h) / 116, (34.36 * h) / 116, P.logo);
    // LILT, lettre par lettre, sous KINDA.
    const mot = 'LILT', n = Math.floor(fen(t, 2.9, 3.6) * mot.length + 0.001);
    if (n > 0) textePixel(ctx, mot.slice(0, n), Math.round(cx - largeurPixel(mot, sL) / 2), Math.round(cy + h / 2 + 3), P.texte, sL);
    const st = pos[5];
    gerbe(ctx, cx + st.x * h, cy + st.y * h, t - 1.95, { n: 22, vitesse: 50, couleur: P.doux, couleur2: P.eclat, graine: 3 });
    for (let i = 0; i < 5; i++) gerbe(ctx, cx + pos[i].x * h, cy + h * 0.45, t - (0.56 + i * 0.13), { n: 7, vitesse: 26, gravite: 60, vie: 0.5, couleur: P.accent, graine: i * 11 });
  },
};

// 2. Titre : l'étiquette, MINI LILT tapé lettre par lettre, puis surligné en rose ; la ligne de la gamme
// seulement si la bande a la place (sinon elle passe dans le bandeau).
export function titre(textes) {
  return {
    id: 'titre',
    nom: 'Titre',
    duree: 6.5,
    dessin(ctx, t, { W, H }) {
      const T = textes.title.toUpperCase();
      // le titre d'abord : le plus grand possible avec l'étiquette au-dessus (7 + 4 LED)
      const sT = clamp(Math.min(Math.floor((W * 0.88) / largeurPixel(T)), Math.floor((H - 12) / 9)), 1, 6);
      const hT = 7 * sT, wT = largeurPixel(T, sT);
      const avecTag = H >= 7 + 4 + hT + 2 * sT + 4 + 7 + 4;
      const total = 7 + 4 + sT + hT + sT + (avecTag ? 4 + 7 : 0);
      const y0 = Math.round((H - total) / 2);
      const yT = y0 + 11 + sT;
      const x0 = Math.round((W - wT) / 2);
      const ue = fen(t, 0.1, 0.6);
      if (ue > 0) textePixel(ctx, textes.eyebrow.slice(0, Math.ceil(ue * textes.eyebrow.length)), W / 2, y0, P.doux, 1, 'centre');
      const n = Math.floor(fen(t, 0.5, 1.4) * T.length + 0.001);
      const plaque = E.inOut(fen(t, 1.7, 2.3));
      // Surlignage : la plaque rose avance par pas de LED, les lettres passent en prune dessus.
      const xp = Math.round((wT + 4 * sT) * plaque);
      if (xp > 0) { ctx.fillStyle = P.logo; ctx.fillRect(x0 - 2 * sT, yT - sT, xp, hT + 2 * sT); }
      if (n > 0) {
        textePixel(ctx, T.slice(0, n), x0, yT, P.texte, sT);
        if (xp > 0) {
          ctx.save(); ctx.beginPath(); ctx.rect(x0 - 2 * sT, yT - sT, xp, hT + 2 * sT); ctx.clip();
          textePixel(ctx, T.slice(0, n), x0, yT, C.prune, sT);
          ctx.restore();
        }
        // curseur de frappe
        if (n < T.length && Math.sin(t * 18) > 0) { ctx.fillStyle = P.logo; ctx.fillRect(x0 + largeurPixel(T.slice(0, n), sT) + sT, yT, sT, hT); }
      }
      const ug = fen(t, 2.4, 3.0);
      if (avecTag && ug > 0) textePixel(ctx, textes.tag.slice(0, Math.ceil(ug * textes.tag.length)), W / 2, yT + hT + sT + 4, P.logo, 1, 'centre');
    },
  };
}

// 3. Gestes : les cinq réglages, un par un, chacun avec son geste.
const GESTES = ['PITCH', 'GLOSS', 'HALO', 'WIDE', 'STUTTER'];
export const gestes = {
  id: 'gestes',
  nom: 'Gestes',
  duree: 7.5,
  dessin(ctx, t, { W, H }) {
    const per = 1.5, k = Math.min(GESTES.length - 1, Math.floor(t / per)), u = (t - k * per) / per;
    const mot = GESTES[k];
    const s = taillePour('STUTTER', W, H - 12, 5);
    const h = 7 * s;
    const y = Math.round((H - h) / 2) - 2;
    const entree = E.out(fen(u, 0, 0.18)), sortie = E.in(fen(u, 0.86, 1));
    const lettres = mot.split('');
    const pas = 6 * s;
    let ecart = 0;
    if (mot === 'WIDE') ecart = Math.round(E.inOut(fen(u, 0.15, 0.6)) * 3 * s);
    const wMot = largeurPixel(mot, s) + ecart * (lettres.length - 1);
    let x = Math.round((W - wMot) / 2);
    const dyE = Math.round((1 - entree) * (H / 2) + sortie * -(H / 2));
    // Halo : un anneau tramé qui s'ouvre autour du mot.
    if (mot === 'HALO') {
      const r = E.out(fen(u, 0.1, 0.8)), rx = wMot / 2 + 4 + r * 10, ry = h / 2 + 3 + r * 6, cx = W / 2, cy = y + h / 2 + dyE;
      for (let yy = Math.floor(cy - ry - 3); yy <= cy + ry + 3; yy++) for (let xx = Math.floor(cx - rx - 3); xx <= cx + rx + 3; xx++) {
        const d = Math.hypot((xx - cx) / rx, (yy - cy) / ry);
        const it = (1 - Math.abs(d - 1) * 4) * (1 - r * 0.6);
        if (it > bayer(xx, yy)) point(ctx, xx, yy, d > 1 ? P.accent : P.logo);
      }
    }
    lettres.forEach((c, i) => {
      let dy = dyE, coul = P.logo, montrer = true;
      // Pitch : les lettres montent en escalier, un demi-ton chacune.
      if (mot === 'PITCH') dy -= Math.round(E.out(fen(u, 0.15 + i * 0.06, 0.4 + i * 0.06)) * (lettres.length - i) * s);
      // Stutter : les lettres coupent et se répètent sur la double croche à 124 BPM.
      if (mot === 'STUTTER') {
        const pasS = Math.floor((t * 124 * 4) / 60);
        montrer = u < 0.2 || u > 0.8 || (pasS + i) % 3 !== 0;
        if ((pasS + i) % 5 === 0 && u > 0.2 && u < 0.8) coul = P.texte;
      }
      if (mot === 'GLOSS') coul = Math.sin(t * 6 - i) > 0.6 ? P.texte : P.logo;
      if (montrer) textePixel(ctx, c, x, y + dy, coul, s);
      x += largeurPixel(c, s) + s + ecart;
    });
    if (mot === 'GLOSS') for (let j = 0; j < 7; j++) {
      const ph = (t * 1.7 + j * 0.37) % 1;
      const ex = W / 2 + (hasard(j + k * 7) - 0.5) * (wMot + 16), ey = y + h / 2 + dyE + (hasard(j * 3 + 1) - 0.5) * (h + 10);
      if (ph < 0.5) eclat(ctx, ex, ey, ph < 0.25 ? 2 : 1, P.eclat);
    }
    // Pagination : un point par geste (kinda-ecran actus).
    GESTES.forEach((_, j) => { ctx.fillStyle = j === k ? P.logo : P.ombre; ctx.fillRect(Math.round(W / 2 - 12 + j * 5), H - 4, 3, 2); });
  },
};

// 4. Tempo : tout bat à 124 BPM (kinda-ecran mascotte.js, sans micro) : égaliseur en blocs en bas,
// le logo s'écrase sur chaque temps, une vague le fait sauter tous les quatre temps.
export const tempo = {
  id: 'tempo',
  nom: 'Tempo',
  duree: 7.8,
  dessin(ctx, t, { W, H }) {
    const bpm = 124;
    const beats = (t * bpm) / 60, ph = beats % 1, n = Math.floor(beats);
    const kick = Math.exp(-ph * 7);
    if (n % 4 === 0) {
      ctx.strokeStyle = P.accent;
      ctx.globalAlpha = Math.exp(-ph * 4);
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, W - 2, H - 2);
      ctx.globalAlpha = 1;
    }
    const nb = Math.max(16, Math.round(W / 8)), bw = W / nb, hEq = H * 0.5;
    for (let k = 0; k < nb; k++) {
      const v = clamp((0.35 + 0.35 * Math.sin(t * 3 + k * 0.7) * Math.sin(t * 1.3 + k * 0.3)) * (0.5 + kick * 0.8) * (1 - (k / nb) * 0.5));
      const hb = Math.round((v * hEq) / 3) * 3;
      for (let y = 0; y < hb; y += 3) {
        ctx.fillStyle = y > hEq * 0.7 ? P.eclat : y > hEq * 0.35 ? P.logo : P.accent;
        ctx.fillRect(Math.round(k * bw + 1), H - 3 - y, Math.max(1, Math.ceil(bw - 2)), 2);
      }
    }
    const h = Math.min(H * 0.46, (W * 0.5) / ratioLogo());
    const vague = n % 4 === 0 ? ph : 1;
    const cy = H * 0.36;
    logo(ctx, {
      cx: W / 2, cy, h, couleur: P.logo,
      lettre: (i) => {
        if (i === 5) return { rot: n * (Math.PI / 5) * 0.5 + kick * 0.3, sx: 1 + kick * 0.4, sy: 1 + kick * 0.4 };
        const saut = Math.sin(clamp((vague - i * 0.08) * 3) * Math.PI);
        return { sy: 1 - kick * 0.16 + saut * 0.08, sx: 1 + kick * 0.1, dy: -saut * h * 0.22, pivot: 'sol' };
      },
    });
    textePixel(ctx, `${bpm} BPM`, W - 4, 3, P.accent, 1, 'droite');
    const st = positionsLettres()[5];
    gerbe(ctx, W / 2 + st.x * h, cy + st.y * h, ph * 0.6, { n: 10, vitesse: 40, couleur: P.doux, vie: 0.6, graine: n });
  },
};

// Le bandeau défilant (kinda-ecran actus) : bande rose, texte prune en police pixel, étoiles entre les mots.
export function bandeau(ctx, t, { x0, y0, W, H }, items) {
  ctx.fillStyle = P.logo;
  ctx.fillRect(x0, y0, W, H);
  const s = Math.max(1, Math.min(Math.floor((H - 4) / 7), Math.floor(W / 100))), by = y0 + Math.round((H - 7 * s) / 2), et = 7 * s;
  const seg = items.map((x) => largeurPixel(x, s) + et + 10 * s);
  const total = seg.reduce((a, v) => a + v, 0);
  let x = x0 - ((t * 24 * s) % total);
  while (x < x0 + W) {
    items.forEach((it, j) => {
      if (x < x0 + W && x + seg[j] > x0) {
        textePixel(ctx, it, Math.round(x), by, C.prune, s);
        etoile(ctx, x + seg[j] - et / 2 - 5 * s, by + et / 2, et, C.prune, t * 2 + j);
      }
      x += seg[j];
    });
  }
}

export const scenes = (textes) => [apparition, titre(textes), gestes, tempo];
