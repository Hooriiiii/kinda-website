// Worker de la maquette Mini Lilt (WEB-030) : tout le dessin se fait ici, sur l'OffscreenCanvas
// transféré par la page. La page ne garde que l'envoi des gestes.
// WEB-035 : un second OffscreenCanvas, l'écran LED du bloc (../ecran/ecran.js), dessiné dans la même boucle.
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
      ecran: m.ecran ?? null,
      textes: m.textes ?? null,
    });
    return;
  }
  moteur?.recevoir(m);
};
