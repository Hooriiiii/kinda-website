// Copié de kinda-mini-motion/src/particules.js (Théo) pour le site KINDA (WEB-030) ; inchangé.
// Particules du Gloss : chaque saturation a les siennes, avec leurs couleurs. Elles naissent sur le
// bord de la goutte Gloss à chaque syllabe (plus de Gloss = plus de particules), jaillissent quand
// on bouge la valeur de Gloss, et une gerbe part quand on change de saturation.
//   SOFT      petits points ronds qui flottent doucement
//   WARM      braises qui montent en vacillant
//   TAPE      tirets qui défilent de côté avec un léger pleurage
//   CRUNCH    éclats anguleux projetés vite, qui retombent
//   VELVET    bouffées tramées qui s'ouvrent lentement
//   CANDY     petits bonbons emballés qui tournent et rebondissent
//   FIZZ      bulles qui montent en zigzag et éclatent
//   NEON      traits de néon qui grésillent
//   BUBBLEGUM bulles qui gonflent puis éclatent
//   POCKET    pixels de console qui sautillent par pas
import { C, px, bayer } from './ui.js';

const liste = [];
let derniere = -1;
let glossAvant = null, reste = 0;

// Dessine un petit motif ligne par ligne : '#' = couleur, '+' = couleur claire.
// Chaque point du motif fait 2 × 2 pixels de matrice, pour qu'on reconnaisse la forme.
const E = 2;
function motif(ctx, lignes, x, y, a, coul = C.rose, clair = C.pale, miroir = false) {
  const h = lignes.length, w = lignes[0].length, x0 = Math.round(x - (w * E) / 2), y0 = Math.round(y - (h * E) / 2);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const c = lignes[j][miroir ? w - 1 - i : i];
    if (c === '#') px(ctx, x0 + i * E, y0 + j * E, E, E, coul, a);
    else if (c === '+') px(ctx, x0 + i * E, y0 + j * E, E, E, clair, a);
  }
}
const BONBON = ['#.+++.#', '.#+#+#.', '#.+++.#'];
const BONBON_TOURNE = ['.#.', '+++', '+#+', '+++', '.#.'];
const ECLAT = [['##.', '.##'], ['#.', '##', '.#'], ['.#', '##']];

const TYPES = {
  SOFT: { n: 3, vie: [1.4, 2], v: [9, 16], g: -2 },
  WARM: { n: 2, vie: [0.9, 1.4], v: [5, 9], g: -7 },
  TAPE: { n: 2, vie: [0.9, 1.3], v: [14, 22], g: 0, cote: true },
  CRUNCH: { n: 3, vie: [0.5, 0.8], v: [26, 44], g: 22 },
  VELVET: { n: 2, vie: [1.4, 2], v: [7, 12], g: 0 },
  CANDY: { n: 2, vie: [1.2, 1.7], v: [12, 20], g: 18 },
  FIZZ: { n: 3, vie: [0.8, 1.3], v: [6, 11], g: -8 },
  NEON: { n: 3, vie: [0.8, 1.2], v: [14, 22], g: 0 },
  BUBBLEGUM: { n: 1, vie: [1, 1.4], v: [3, 6], g: -3 },
  POCKET: { n: 2, vie: [0.9, 1.3], v: [10, 16], g: 15 },
};
const entre = ([a, b]) => a + Math.random() * (b - a);
// Rayon où naissent les particules : juste au-delà du bord lumineux de la goutte, proportionnel
// à sa taille (la lueur d'une grosse goutte déborde plus loin que celle d'une petite).
const bord = (g) => g.r * 1.12 + 3;
// Couleurs propres à chaque saturation (hors palette rose, pour qu'on reconnaisse la saveur).
// Chaque particule tire une couleur principale à sa naissance.
const COULEURS = {
  SOFT: ['#CDB8FF', '#FFD3B8', '#FFF7FA'], // lavande, pêche, blanc rosé
  WARM: ['#FF9A3C', '#FF5A36'], // braises orange et rouge
  TAPE: ['#F3E3C3', '#C9A27A'], // crème et marron de bande magnétique
  CRUNCH: ['#FFFFFF', '#FFE36E', '#FF6B6B'], // éclats blancs, jaunes, rouges
  VELVET: ['#9B5DE5', '#C77DFF'], // velours violet
  CANDY: ['#7FE3C2', '#FFE36E', '#FD8BC3', '#B79CFF', '#FF9E7A'], // menthe, citron, fraise, lilas, abricot
  FIZZ: ['#9FF3FF', '#C8FFE8'], // bulles cyan et menthe
  NEON: ['#3CF2FF', '#FF3CF0', '#B6FF3C'], // néon cyan, magenta, citron vert
  BUBBLEGUM: ['#FF7EC8', '#8FD3FF'], // chewing-gum rose et bleu ciel
  POCKET: ['#9BBC0F', '#8BAC0F'], // vert de console de poche
};

function naitre(type, g, t) {
  const d = TYPES[type];
  // Elles naissent tout autour de la goutte et partent vers l'extérieur (Tape file de côté).
  const a = Math.random() * Math.PI * 2, v = entre(d.v);
  const vx = d.cote ? Math.sign(Math.cos(a) || 1) * v : Math.cos(a) * v, vy = d.cote ? Math.sin(a) * v * 0.2 : Math.sin(a) * v;
  liste.push({
    type, t0: t, vie: entre(d.vie), x: g.cx + Math.cos(a) * bord(g), y: g.cy + Math.sin(a) * bord(g),
    vx, vy, g: d.g, ph: Math.random() * 6.28, forme: Math.floor(Math.random() * 3),
    c: COULEURS[type][Math.floor(Math.random() * COULEURS[type].length)],
  });
}

// À appeler à chaque image : émet selon la voix, fait avancer et dessine. `haut` : on ne dessine
// rien au-dessus (le nom GLOSS).
export function particules(ctx, env, g, type, haut) {
  if (env.mouvement === 'fixe') { liste.length = 0; return; } // réglage « Fixes » : pas de particules
  const { e, s, t, dt } = env;
  if (e.sat !== derniere) { if (derniere >= 0) for (let i = 0; i < 8; i++) naitre(type, g, t); derniere = e.sat; }
  if (env.joue && e.v.gloss > 0 && s.syllabe > 0.9 && Math.random() < 0.25 + e.v.gloss / 110) {
    const nb = Math.max(1, Math.round(TYPES[type].n * (0.4 + e.v.gloss / 70)));
    for (let i = 0; i < nb; i++) naitre(type, g, t);
  }
  // Quand on bouge Gloss, ça jaillit : plus la valeur change vite, plus il en sort.
  if (glossAvant !== null) {
    reste += Math.abs(e.v.gloss - glossAvant) * 0.3;
    if (env.glisse?.cle === 'gloss' && Math.random() < 0.35) reste += 1;
    for (; reste >= 1 && liste.length < 220; reste -= 1) naitre(type, g, t);
    reste = Math.min(reste, 2);
  }
  glossAvant = e.v.gloss;
  if (liste.length > 220) liste.splice(0, liste.length - 220);
  for (let i = liste.length - 1; i >= 0; i--) {
    const p = liste[i], age = (t - p.t0) / p.vie;
    if (age >= 1) { liste.splice(i, 1); continue; }
    p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    // la goutte grossit ou rétrécit : les particules restent hors d'elle (repoussées vers son bord)
    const dx = p.x - g.cx, dy = p.y - g.cy, d = Math.hypot(dx, dy) || 1, b = bord(g);
    if (d < b) { // posée sur le bord : elle rebondit et glisse sur la goutte au lieu de s'empiler
      const nx = dx / d, ny = dy / d, vn = p.vx * nx + p.vy * ny;
      p.x = g.cx + nx * b; p.y = g.cy + ny * b;
      if (vn < 0) { p.vx -= 1.6 * vn * nx; p.vy -= 1.6 * vn * ny; }
      p.vx += (nx >= 0 ? 1 : -1) * 6 * dt * 60 * 0.1;
    }
    const sol = g.cy + g.r * 1.5 + 6; // les bonbons et pixels rebondissent sous la goutte, selon sa taille
    if ((p.type === 'CANDY' || p.type === 'POCKET') && p.y > sol && p.vy > 0) { p.y = sol; p.vy *= -0.5; p.vx *= 0.7; }
    if (p.y < haut) continue;
    dessiner(ctx, p, age, t);
  }
}

function dessiner(ctx, p, age, t) {
  const a = age < 0.15 ? age / 0.15 : 1 - Math.max(0, age - 0.6) / 0.4;
  const x = Math.round(p.x), y = Math.round(p.y);
  switch (p.type) {
    case 'SOFT': motif(ctx, ['.#.', '###', '.#.'], x, y, a * 0.9, p.c); break;
    case 'WARM': { // braise : vacille entre rose et rose profond en montant
      const f = Math.sin(t * 12 + p.ph) > 0; // < 3 vacillements par seconde
      const bx = x + Math.round(Math.sin(t * 6 + p.ph) * 1.5);
      px(ctx, bx, y, 2, 3, f ? '#FF9A3C' : '#FF5A36', a); px(ctx, bx, y - 1, 2, 1, '#FFE08A', a * 0.8); break;
    }
    case 'TAPE': { const ty = y + Math.round(Math.sin(t * 9 + p.ph)); px(ctx, x - 4, ty, 8, 2, p.c, a); px(ctx, x - 7, ty, 2, 2, p.c, a * 0.5); break; }
    case 'CRUNCH': motif(ctx, ECLAT[p.forme], x, y, a, p.c, p.c); break;
    case 'VELVET': { // bouffée tramée qui s'ouvre
      const R = 3 + age * 10;
      for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
        const d = Math.hypot(dx, dy) / R; if (d > 1) continue;
        if ((1 - d) * 0.75 * a > bayer(x + dx, y + dy)) px(ctx, x + dx, y + dy, 1, 1, d < 0.5 ? '#C77DFF' : '#6A2FA8', 0.85);
      }
      break;
    }
    case 'CANDY': { // bonbon emballé qui tourne : de face, puis de profil
      const tour = Math.floor((t * 6 + p.ph) % 4);
      motif(ctx, tour % 2 ? BONBON_TOURNE : BONBON, x, y, a, p.c, '#FFFFFF', tour === 2); break;
    }
    case 'FIZZ': { // bulle qui zigzague, éclate en croix à la fin
      const bx = x + Math.round(Math.sin(t * 8 + p.ph) * 1.5);
      if (age > 0.85) { px(ctx, bx - 3, y, 7, 1, '#FFFFFF', a); px(ctx, bx, y - 3, 1, 7, '#FFFFFF', a); }
      else motif(ctx, ['.#.', '#+#', '.#.'], bx, y, a, p.c, '#FFFFFF');
      break;
    }
    case 'NEON': { // trait qui grésille : allumé, éteint, rallumé
      if (Math.sin(t * 15 + p.ph * 7) > -0.6) { // grésille sous 3 Hz
        const L = 7, dx = Math.round(Math.cos(p.ph) * L), dy = Math.round(Math.sin(p.ph) * L);
        for (let k = 0; k <= L; k++) px(ctx, x + Math.round((dx * k) / L), y + Math.round((dy * k) / L), 2, 2, p.c, a);
      }
      break;
    }
    case 'BUBBLEGUM': { // bulle qui gonfle puis éclate en points
      if (age < 0.8) {
        const R = 2 + age * 9;
        for (let k = 0; k < 6.28; k += 1 / R) px(ctx, Math.round(x + Math.cos(k) * R), Math.round(y + Math.sin(k) * R), 1, 1, p.c, a);
        px(ctx, Math.round(x - R * 0.4), Math.round(y - R * 0.4), 2, 2, '#FFFFFF', a);
      } else for (let k = 0; k < 6; k++) { const R = 11 + (age - 0.8) * 25; px(ctx, Math.round(x + Math.cos(k) * R), Math.round(y + Math.sin(k) * R), 2, 2, p.c, a); }
      break;
    }
    case 'POCKET': { // pixel de console : se déplace par pas, comme à 8 images par seconde
      const sx = Math.round(p.x / 3) * 3, sy = Math.round(p.y / 3) * 3;
      px(ctx, sx, sy, 3, 3, Math.floor(t * 5 + p.ph) % 2 ? '#9BBC0F' : '#306230', a); break; // 2,5 Hz
    }
    default: break;
  }
}

