// Worker du bloc #lilt (WEB-030, WEB-039) : tout le dessin se fait ici, sur l'OffscreenCanvas de l'écran
// transféré par la page. La page ne garde que la taille, l'arrêt hors écran et le bouton « passer ».
// WEB-047 : tout le texte de l'écran est en police pixel (plus d'étiquettes en Archivo Narrow) : le Worker
// ne charge plus de police ; « Lilt » sous le logo du plugin arrive en image depuis la page.
import { creerMoteur } from './moteur.js';

let moteur = null;
self.onmessage = ({ data: m }) => {
  if (m.type === 'init') {
    moteur = creerMoteur(m.canvas, {
      envoyer: (msg) => self.postMessage(msg),
      creerCanvas: (w, h) => new OffscreenCanvas(w, h),
      fps: m.fps,
      calme: m.calme,
      lilt: m.lilt,
      textes: m.textes,
    });
    return;
  }
  moteur?.recevoir(m);
};
