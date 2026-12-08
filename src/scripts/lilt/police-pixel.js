// Copié de kinda-mini-motion/src/lib/police-pixel.js (Théo) pour le site KINDA (WEB-030) ;
// ajout : segments(), pour dessiner un texte en LED dans un SVG au build.
// Police pixel 5 x 7 (reprise de Gouluk Station), majuscules.
// WEB-038 : les capitales accentuées du français (À Â É È Ê Ë Î Ï Ô Ù Û Ü Ç) gardent leur accent :
// deux rangées d'accent au-dessus de la lettre (rangées -3 et -2 ; la rangée -1 reste vide), la
// cédille sous la ligne (rangées 7 et 8). La lettre garde ses 7 rangées et sa largeur. Seule source
// des accents du site : l'écran du plateau (ecran/mot.js) s'en sert aussi.
// On dessine dans un contexte 2D, un fillRect par suite de pixels allumés.
const G = {
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
  C: ['.###.', '#...#', '#....', '#....', '#....', '#...#', '.###.'],
  D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  F: ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
  G: ['.###.', '#...#', '#....', '#.###', '#...#', '#...#', '.####'],
  H: ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  I: ['.###.', '..#..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  J: ['..###', '...#.', '...#.', '...#.', '...#.', '#..#.', '.##..'],
  K: ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'],
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
  N: ['#...#', '#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#'],
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  Q: ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  V: ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
  W: ['#...#', '#...#', '#...#', '#.#.#', '#.#.#', '#.#.#', '.#.#.'],
  X: ['#...#', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '#...#'],
  Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'],
  Z: ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],
  0: ['.###.', '#...#', '#..##', '#.#.#', '##..#', '#...#', '.###.'],
  1: ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  2: ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'],
  3: ['#####', '...#.', '..#..', '...#.', '....#', '#...#', '.###.'],
  4: ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
  5: ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  6: ['..##.', '.#...', '#....', '####.', '#...#', '#...#', '.###.'],
  7: ['#####', '....#', '...#.', '..#..', '.#...', '.#...', '.#...'],
  8: ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
  9: ['.###.', '#...#', '#...#', '.####', '....#', '...#.', '.##..'],
  ':': ['.', '#', '#', '.', '#', '#', '.'],
  '.': ['.', '.', '.', '.', '.', '#', '#'],
  ',': ['..', '..', '..', '..', '..', '.#', '#.'],
  "'": ['#', '#', '.', '.', '.', '.', '.'],
  '!': ['#', '#', '#', '#', '#', '.', '#'],
  '-': ['....', '....', '....', '####', '....', '....', '....'],
  '/': ['.....', '....#', '...#.', '..#..', '.#...', '#....', '.....'],
  '&': ['.##..', '#..#.', '#.#..', '.#...', '#.#.#', '#..#.', '.##.#'],
  '?': ['.###.', '#...#', '....#', '...#.', '..#..', '.....', '..#..'],
  '(': ['..#', '.#.', '#..', '#..', '#..', '.#.', '..#'],
  ')': ['#..', '.#.', '..#', '..#', '..#', '.#.', '#..'],
  ' ': ['...', '...', '...', '...', '...', '...', '...'],
};
G['%'] = ['##..#', '##.#.', '..#..', '..#..', '.#...', '#.##.', '#..##'];
G['+'] = ['.....', '..#..', '..#..', '#####', '..#..', '..#..', '.....'];
G['#'] = ['.#.#.', '.#.#.', '#####', '.#.#.', '#####', '.#.#.', '.#.#.'];
G['@'] = ['.###.', '#...#', '#.###', '#.#.#', '#.###', '#....', '.####'];
G['"'] = ['#.#', '#.#', '...', '...', '...', '...', '...'];
G['>'] = ['#...', '.#..', '..#.', '...#', '..#.', '.#..', '#...'];
G['<'] = ['...#', '..#.', '.#..', '#...', '.#..', '..#.', '...#'];
G['·'] = ['.', '.', '.', '#', '.', '.', '.'];

export const HAUTEUR = 7;
// Rangées prises au-dessus de la lettre par un accent (deux rangées + une vide), et dessous par la cédille.
export const HAUT_ACCENT = 3;
export const BAS_CEDILLE = 2;
const ACCENTS = {
  '́': ['...#.', '..#..'], // aigu
  '̀': ['.#...', '..#..'], // grave
  '̂': ['..#..', '.#.#.'], // circonflexe
  '̈': ['.#.#.', '.....'], // tréma
};
const CEDILLE = ['..#..', '.##..'];
// Lettre + accent gardés ; tout autre signe diacritique est retiré, comme avant.
const GARDE = /^[AEIOUC][̧̀́̂̈]$/;
const norm = (t) => {
  const s = String(t).replace(/[’‘]/g, "'").replace(/[«»“”]/g, '"').replace(/[–—‑]/g, '-').replace(/[  ]/g, ' ').toUpperCase();
  let out = '';
  for (const c of s.normalize('NFC')) {
    const d = c.normalize('NFD');
    out += d.length === 1 || GARDE.test(d) ? c : d.replace(/[̀-ͯ]/g, '');
  }
  return out;
};
// La lettre (7 rangées) ; une capitale accentuée prend celle de sa lettre de base.
const glyphe = (c) => G[c] || G[c.normalize('NFD')[0]] || G['?'];
// Les rangées en plus d'une capitale accentuée : [{ y, ligne }] ou null.
function extras(c) {
  const d = c.normalize('NFD');
  if (d.length < 2) return null;
  if (d[1] === '̧') return CEDILLE.map((ligne, k) => ({ y: HAUTEUR + k, ligne }));
  const a = ACCENTS[d[1]];
  return a ? a.map((ligne, k) => ({ y: k - HAUT_ACCENT, ligne })) : null;
}

export function largeur(texte, s = 1) {
  let w = 0;
  for (const c of norm(texte)) w += glyphe(c)[0].length + 1;
  return Math.max(0, w - 1) * s;
}

// align : 'gauche' | 'centre' | 'droite' ; s : taille d'un pixel de la police.
export function textePixel(ctx, texte, x, y, couleur, s = 1, align = 'gauche') {
  let cx = Math.round(align === 'centre' ? x - largeur(texte, s) / 2 : align === 'droite' ? x - largeur(texte, s) : x);
  ctx.fillStyle = couleur;
  for (const c of norm(texte)) {
    const g = glyphe(c);
    // Site : un fillRect par suite de pixels allumés (même image, ~3 fois moins d'appels).
    for (const [r, k, n] of runsDe(c, g)) ctx.fillRect(cx + k * s, Math.round(y) + r * s, n * s, s);
    cx += (g[0].length + 1) * s;
  }
}

const RUNS = new Map();
const suites = (l, r, ligne) => {
  for (let k = 0; k < ligne.length; ) {
    if (ligne[k] !== '#') { k++; continue; }
    let n = 0;
    while (ligne[k + n] === '#') n++;
    l.push([r, k, n]);
    k += n;
  }
};
function runsDe(c, g) {
  let l = RUNS.get(c);
  if (l) return l;
  l = [];
  for (let r = 0; r < g.length; r++) suites(l, r, g[r]);
  for (const { y, ligne } of extras(c) || []) suites(l, y, ligne);
  RUNS.set(c, l);
  return l;
}

// Site KINDA (WEB-030) : les pixels allumés d'un texte, pour le dessiner hors canvas (SVG au build).
// Renvoie les suites de pixels allumés { x, y, n } (y de -3 à 8 : accents au-dessus, cédille dessous),
// la largeur en cellules, la hauteur de la lettre (7) et haut / bas : les rangées prises au-dessus et
// au-dessous par les accents de ce texte (0 sans accent).
export function segments(texte) {
  const runs = [];
  let cx = 0, haut = 0, bas = 0;
  for (const c of norm(texte)) {
    const g = glyphe(c);
    for (const [r, k, n] of runsDe(c, g)) {
      runs.push({ x: cx + k, y: r, n });
      if (r < 0) haut = HAUT_ACCENT;
      if (r >= HAUTEUR) bas = BAS_CEDILLE;
    }
    cx += g[0].length + 1;
  }
  return { runs, largeur: Math.max(0, cx - 1), hauteur: HAUTEUR, haut, bas };
}
