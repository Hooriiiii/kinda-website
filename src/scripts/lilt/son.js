// Repris de kinda-mini-motion/src/son.js (Théo) pour le site KINDA (WEB-030).
// Retiré pour le site : le micro (jamais de getUserMedia). Seule reste la voix simulée, muette :
// rien n'est joué, elle ne sert qu'à faire vivre l'interface.
// Calcule, pour l'affichage seulement, ce que le plugin publierait par atomics :
// niveau d'entrée, bandes de fréquence, pas en cours, porte du stutter, queue du Halo, niveau de sortie.
import { EVERY, CYCLE_RATE, TRANCHE } from './etat.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const NB_BANDES = 12;
const PAS_S = 0.125; // une double-croche à 120 BPM

function voixSimulee(t) {
  const ph = t % 4;
  const porte = clamp(ph / 0.12) * clamp((3.3 - ph) / 0.15);
  const syllabe = Math.max(0, Math.sin(t * 2 * Math.PI * 3.3 + Math.sin(t * 1.1) * 1.6));
  return porte * syllabe ** 0.7 * (0.62 + 0.38 * Math.sin(t * 0.9));
}

export function creerSon() {
  const s = {
    source: 'voix',
    t: 0, entree: 0, sortie: 0, crete: 0, queue: 0, porte: 1,
    bandes: new Float32Array(NB_BANDES), bandesSortie: new Float32Array(NB_BANDES),
    pas: -1, mesure: 0, stutterSurMesure: false, nouveauPas: false, typePas: '.', pasActif: false,
    syllabe: 0, // impulsion à chaque attaque de la voix (0..1, décroît)
    histo: [],

    lireEntree(e) {
      const B = this.bandes;
      const v = voixSimulee(this.t);
      // Formants : deux bosses qui glissent ; Pitch monte tout, Character déplace la seconde.
      const f1 = 2.2 + Math.sin(this.t * 1.7) * 1.2 + e.v.pitch * 0.18;
      const f2 = 6.5 + Math.sin(this.t * 2.3 + 1) * 1.5 + e.v.character * 0.35;
      for (let k = 0; k < NB_BANDES; k++) {
        B[k] = clamp(v * (Math.exp(-((k - f1) ** 2) / 2.5) + 0.7 * Math.exp(-((k - f2) ** 2) / 3) + 0.08));
      }
      return v;
    },

    avancer(dt, e, joue) {
      if (!joue) { this.entree *= 0.9; this.sortie = Math.max(0, this.sortie - dt * 2); this.queue *= 0.97; this.porte = 1; this.bandesSortie.fill(0); this.syllabe *= 0.9; return; }
      this.t += dt;
      const precedente = this.entree;
      const brut = this.lireEntree(e);
      this.entree += (brut - this.entree) * clamp(dt * (brut > this.entree ? 40 : 14));
      if (brut > 0.35 && precedente < 0.25) this.syllabe = 1;
      this.syllabe = Math.max(0, this.syllabe - dt * 3);

      // Minutage du vrai Stutter (Stutter.cpp) : le cycle du motif dure (Rate × mesures écrites) ;
      // seule la fenêtre finale de chaque période EVERY joue (la dernière mesure, ou tout le dernier
      // cycle s'il dure plus d'une mesure, ou tout le temps si le cycle couvre la période).
      const t = this.t, N = EVERY[e.every], mesure = PAS_S * 16;
      this.mesure = Math.floor(t / mesure) % N;
      const parMesure = e.parMesure(), off = parMesure ? this.mesure : 0; // mesure comptée depuis le début
      const motif = e.motifDe(off), S = motif.pas.length;
      const cycle = CYCLE_RATE[e.rate] * (S / 16) * mesure, dureePas = cycle / S, periode = N * mesure;
      // Mesures indépendantes : chaque mesure joue son propre motif (une mesure vide laisse passer).
      // Sinon, minutage du vrai Stutter : seule la fenêtre finale de chaque période EVERY joue.
      const fenetre = Math.max(cycle, mesure);
      const dansFenetre = parMesure ? e.aDuContenu(off) : !(fenetre < periode && (t % periode) < periode - fenetre);
      const i = Math.floor(((t / cycle) % 1) * S);
      this.offCourant = off;
      this.mesuresJouees = parMesure ? 1 : Math.min(N, Math.round(fenetre / mesure));
      this.stutterSurMesure = dansFenetre && e.stutterOn && e.v.amount > 0;
      this.nouveauPas = i !== this.pas;
      this.pas = i;
      this.typePas = motif.pas[i];
      this.pasActif = this.stutterSurMesure && e.actif(i, off);
      this.phasePas = ((t / dureePas) % 1);

      // Historique court pour rejouer une tranche (pas répété).
      this.histo.push(this.entree);
      if (this.histo.length > 480) this.histo.shift();
      let mouille = this.entree, porte = 1;
      if (this.pasActif && this.typePas === 'x') { mouille = 0; porte = 0; }
      if (this.pasActif && this.typePas === 'r') {
        const longueur = dureePas * (TRANCHE[motif.genres[i]] ?? 1);
        const tranche = Math.max(2, Math.round(longueur / Math.max(dt, 1 / 120)));
        const k = this.histo.length - 1 - tranche + ((Math.floor((t % longueur) / Math.max(dt, 1 / 120))) % tranche);
        mouille = this.histo[Math.max(0, k)] ?? 0;
      }
      this.porte = porte;
      const h = e.v.halo / 100, entreeHalo = e.ordre === 0 ? mouille : this.entree;
      this.queue += (entreeHalo - this.queue) * clamp(dt * (entreeHalo > this.queue ? 14 : 1 / (0.15 + h * 1.4)));
      const sortie = e.ordre === 0 ? mouille + this.queue * h * 0.6 : porte * (mouille + this.queue * h * 0.6);
      this.sortie += (sortie - this.sortie) * clamp(dt * (sortie > this.sortie ? 30 : 8));
      this.crete = Math.max(this.sortie, this.crete - dt * 0.6);
      const g = this.entree > 0.001 ? clamp(mouille / this.entree, 0, 2) : 0;
      for (let k = 0; k < NB_BANDES; k++) this.bandesSortie[k] = clamp(this.bandes[k] * (porte ? g : 0) + this.queue * h * 0.3 * (k > 4 ? 0.6 : 1));
    },
  };
  return s;
}
