// Worker du bloc #lilt (WEB-030, WEB-039) : tout le dessin se fait ici, sur l'OffscreenCanvas de l'écran
// transféré par la page. La page ne garde que la taille, l'arrêt hors écran et le bouton « passer ».
// WEB-043 : les étiquettes et surlignages de kinda-ecran écrivent en Archivo Narrow ; le Worker n'a pas
// les polices de la page : il charge la même (self-hosted, @fontsource) avant de dessiner.
import { creerMoteur } from './moteur.js';
import police from '@fontsource/archivo-narrow/files/archivo-narrow-latin-600-normal.woff2?url';

const pret = (async () => {
  try {
    const f = new FontFace('Archivo Narrow', `url(${police})`, { weight: '600' });
    self.fonts.add(f);
    await f.load();
  } catch { /* the fallback face is fine */ }
})();

let moteur = null;
const enAttente = [];
self.onmessage = async ({ data: m }) => {
  if (m.type === 'init') {
    await pret;
    moteur = creerMoteur(m.canvas, {
      envoyer: (msg) => self.postMessage(msg),
      creerCanvas: (w, h) => new OffscreenCanvas(w, h),
      fps: m.fps,
      calme: m.calme,
      lilt: m.lilt,
      textes: m.textes,
    });
    enAttente.splice(0).forEach((x) => moteur.recevoir(x));
    return;
  }
  if (moteur) moteur.recevoir(m); else enAttente.push(m);
};
