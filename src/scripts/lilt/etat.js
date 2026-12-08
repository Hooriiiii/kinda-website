// Copié de kinda-mini-motion/src/etat.js (Théo) pour le site KINDA (WEB-030) ; inchangé.
// État du plugin simulé : réglages (mêmes noms, plages et choix que Parameters.h de Kinda Mini).
// Les motifs de pas sont approchés : la vraie table vit dans StutterPatterns.h.

export const BOUTONS = {
  // D-046 : Pitch descend jusqu'à -12 ; valeur signée, violet sous zéro comme Character.
  pitch: { label: 'PITCH', min: -12, max: 12, def: 4, pas: 1, unite: 'ST', bipolaire: true,
    fmt: (v) => (Math.round(v) > 0 ? '+' : '') + String(Math.round(v)) },
  character: { label: 'CHARACTER', min: -3, max: 7, def: 0, pas: 0.1, unite: 'ST', bipolaire: true,
    fmt: (v) => (Math.abs(v) < 0.05 ? '0.0' : (v > 0 ? '+' : '-') + Math.abs(v).toFixed(1)) },
  wide: { label: 'WIDE', min: 0, max: 100, def: 0, pas: 1, unite: '%', fmt: (v) => String(Math.round(v)) },
  amount: { label: 'AMOUNT', min: 0, max: 100, def: 100, pas: 1, unite: '%', fmt: (v) => String(Math.round(v)) },
  gloss: { label: 'GLOSS', min: 0, max: 100, def: 40, pas: 1, unite: '%', fmt: (v) => String(Math.round(v)) },
  halo: { label: 'HALO', min: 0, max: 100, def: 30, pas: 1, unite: '%', fmt: (v) => String(Math.round(v)) },
};
export const ORDRE_BOUTONS = ['pitch', 'character', 'wide', 'amount', 'gloss', 'halo'];

// Les 8 motifs du vrai plugin (docs/design/stutter-patterns.md, StutterPatterns.h, D-041) :
// 16 pas de double croche par mesure (Build : 2 mesures, 32 pas). Chaque pas : '.' passe, 'x' coupe,
// ou une répétition dont la lettre dit la longueur de la tranche rejouée : q 1/4, e 1/8, a 1/16,
// b 1/32, t triolet de double croche. Le nombre après chaque pas actif est son seuil d'Amount (%) :
// le pas agit à partir de ce réglage. Les « remplissages » grandissent depuis la fin de la mesure.
const TABLES = {
  FLICKER: { pas: '.x...x...x...x.x', seuils: { 1: 35, 5: 15, 9: 25, 13: 5, 15: 50 } },
  SHUFFLE: { pas: '..x..x....x..xaa', seuils: { 2: 35, 5: 15, 10: 25, 13: 5, 14: 50, 15: 50 } },
  RATTLE: { pas: '............aabb', seuils: { 12: 50, 13: 50, 14: 25, 15: 25 } },
  BRAKE: { pas: '........eeeeaaxx', seuils: { 8: 85, 9: 85, 10: 85, 11: 85, 12: 50, 13: 50, 14: 25, 15: 25 } },
  'HALF-TIME': { pas: '....qqqq....qqqq', seuils: { 4: 50, 5: 50, 6: 50, 7: 50, 12: 25, 13: 25, 14: 25, 15: 25 } },
  TRIPLETS: { pas: '........tttttttt', seuils: { 8: 70, 9: 70, 10: 70, 11: 70, 12: 50, 13: 50, 14: 25, 15: 25 } },
  'SPEED-UP': { pas: '....eeeeaaaabbbb', seuils: { 4: 85, 5: 85, 6: 85, 7: 85, 8: 70, 9: 70, 10: 70, 11: 70, 12: 50, 13: 50, 14: 25, 15: 25 } },
  BUILD: { pas: '........qqqqqqqq' + 'eeeeeeeeaaaabbbx', seuils: Object.fromEntries([...Array(8)].map((_, j) => [8 + j, 85]).concat([...Array(12)].map((_, j) => [16 + j, 70]), [[28, 50], [29, 50], [30, 25], [31, 25]])) },
};
// Longueur de la tranche rejouée, en pas (une double croche = 1).
export const TRANCHE = { q: 4, e: 2, a: 1, b: 0.5, t: 2 / 3 };
export const estRepete = (k) => k in TRANCHE;
// Type simple d'un pas pour l'affichage et l'édition : '.' passe, 'x' coupe, 'r' répète.
export const typeSimple = (k) => (k === '.' || k === 'x' ? k : 'r');
const SEUIL_EDITE = 5; // une cellule modifiée agit dès 5 % d'Amount
// Compatibilité avec les anciennes versions du prototype (motifs en '.', 'x', 'r').
export const MOTIFS = Object.fromEntries(Object.entries(TABLES).map(([k, m]) => [k, m.pas.split('').map(typeSimple).join('')]));
export const NOMS_MOTIFS = Object.keys(MOTIFS);
export const SATURATIONS = ['Soft', 'Warm', 'Tape', 'Crunch', 'Velvet', 'Candy', 'Fizz', 'Neon', 'Bubblegum', 'Pocket'];
export const RATES = ['4/1', '2/1', '1/1', '1/2', '1/4'];
export const TRANCHE_RATE = [2, 1.5, 1, 0.5, 0.25]; // ancien prototype
// Rate étire ou resserre le cycle du motif : 4/1 = 4 mesures pour une mesure écrite, 1/4 = un quart.
export const CYCLE_RATE = [4, 2, 1, 0.5, 0.25];
export const EVERY = [1, 2, 4, 8];
export const MODES = ['MIX', 'TRACK', 'AUTO'];


export function creerEtat() {
  const e = {
    v: { pitch: 4, character: 1.5, wide: 35, amount: 100, gloss: 55, halo: 45 },
    // D-049 : un interrupteur Stutter (éteint par défaut) ; Amount reste dedans, à 100 % par défaut.
    stutterOn: false,
    motif: 0, motifT0: -9, every: 0, rate: 2, ordre: 0, sat: 1, mode: 2,
    // MESURES INDÉPENDANTES (essai du prototype, pas encore dans le plugin) : chaque mesure de la
    // période EVERY a sa propre rangée de pas, numérotée depuis le début (0 = la première).
    // La première part du motif d'usine ; les suivantes partent vides (la voix passe).
    // Passer de EVERY 2 à 4 garde les 2 mesures éditées comme les 2 premières des 4 ; de 4 à 1, seule
    // la première joue, mais les 3 autres restent en mémoire et reviennent si on remonte à 4.
    // Les modifications sont gardées par motif et par mesure : edits[motif][mesure] = { pas: type }.
    edits: Object.fromEntries(NOMS_MOTIFS.map((m) => [m, {}])),
    sel: 0, // la mesure affichée et modifiée (0 = la première)
    pas: [], genres: [], modifie: false, cache: new Map(),
    regler(cle, val) {
      const b = BOUTONS[cle];
      const v = Math.min(b.max, Math.max(b.min, val));
      this.v[cle] = Math.round(v / b.pas) * b.pas;
    },
    usine() { return TABLES[NOMS_MOTIFS[this.motif]]; },
    // Chaque mesure a son motif tant que le cycle tient dans une mesure (Rate 1/1, 1/2, 1/4, hors
    // Build). Sinon (Build, Rate 2/1 ou 4/1) le motif couvre plusieurs mesures : une seule rangée.
    parMesure() { return CYCLE_RATE[this.rate] * (this.usine().pas.length / 16) <= 1; },
    base(off) { const u = this.usine().pas; return off === 0 ? u : '.'.repeat(u.length); },
    editsDe(off) { const m = this.edits[NOMS_MOTIFS[this.motif]]; return (m[off] ??= {}); },
    // Motif d'une mesure : sa base, puis les cellules modifiées par-dessus (mis en cache).
    motifDe(off) {
      if (!this.parMesure()) off = 0;
      if (!this.cache.has(off)) {
        const ed = this.editsDe(off), genres = this.base(off).split('').map((k, i) => (i in ed ? ed[i] : k));
        this.cache.set(off, { genres, pas: genres.map(typeSimple) });
      }
      return this.cache.get(off);
    },
    construire() {
      this.cache.clear();
      if (!this.parMesure()) this.sel = 0;
      this.sel = Math.min(this.sel, EVERY[this.every] - 1);
      const m = this.motifDe(this.sel);
      this.genres = m.genres; this.pas = m.pas;
      this.modifie = Object.keys(this.editsDe(this.sel)).length > 0;
    },
    nombrePas() { return this.pas.length; },
    edite(i, off = this.sel) { return i in this.editsDe(off); },
    seuil(i, off = this.sel) {
      if (off > 0 || this.edite(i, off)) return SEUIL_EDITE;
      return this.usine().seuils[i] ?? 101;
    },
    aDuContenu(off) { return this.motifDe(off).pas.some((k) => k !== '.'); },
    choisirMotif(d, t) {
      this.motif = (this.motif + d + NOMS_MOTIFS.length) % NOMS_MOTIFS.length;
      this.motifT0 = t; this.construire();
    },
    choisirMesure(off, t) { if (off === this.sel) return; this.sel = off; this.motifT0 = t; this.construire(); },
    // à appeler quand Every ou Rate changent (la mesure choisie peut ne plus être jouée ; ses pas,
    // eux, restent en mémoire)
    reglerTemps() { this.construire(); },
    // Fixe le type simple d'un pas de la mesure affichée. Revenir au type de base efface la
    // modification. Une répétition ajoutée rejoue une double croche.
    definirPas(i, simple) {
      if (i === 0 && simple === 'r') return; // la tranche du pas 0 serait avant le début du cycle
      const ed = this.editsDe(this.sel), k0 = this.base(this.sel)[i];
      if (typeSimple(k0) === simple) delete ed[i];
      else ed[i] = simple === 'r' ? 'a' : simple;
      this.construire();
    },
    // Clic : passe → coupe → répète → passe (pas 0 : passe → coupe → passe).
    basculerPas(i) {
      const suivant = { '.': 'x', x: i === 0 ? '.' : 'r', r: '.' }[this.pas[i]];
      this.definirPas(i, suivant);
    },
    reinitialiserMotif(t) { this.edits[NOMS_MOTIFS[this.motif]][this.sel] = {}; this.motifT0 = t; this.construire(); },
    actif(i, off = this.sel) { return this.stutterOn && this.motifDe(off).pas[i] !== '.' && this.v.amount >= this.seuil(i, off); },
  };
  e.construire();
  return e;
}
