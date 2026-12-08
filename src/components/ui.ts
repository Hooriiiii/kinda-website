/**
 * Interface strings, all from `site.ui` (src/content/site.json, web-content's file).
 * The fallbacks below are the strings shipped before these keys existed (WEB-022):
 * they keep the build green until the keys land and are the only French
 * literals outside site.json. Components read `ui`, never a literal.
 */
import { site } from "../lib/site";

type Aria = { main?: string; menu?: string; footer?: string };
type Extra = {
  manifesteEyebrow?: string;
  branchesHeading?: string;
  roadmapHeading?: string;
  faqHeading?: string;
  miniTag?: string;
  sourcePrefix?: string;
  heroSecondary?: string;
  contactCta?: string;
  liltSemitones?: string;
  skipLink?: string;
  aria?: Aria;
};
const raw = site.ui as typeof site.ui & Extra;
const contactNav = site.nav[site.nav.length - 1];

export const ui = {
  menu: raw.menu,
  notFound: raw.notFound,
  principlesHeading: raw.principlesHeading,
  // An empty string hides the eyebrow.
  manifesteEyebrow: raw.manifesteEyebrow ?? "Le manifeste",
  branchesHeading: raw.branchesHeading ?? "Ce qu'on fait",
  roadmapHeading: raw.roadmapHeading ?? "Où on va",
  faqHeading: raw.faqHeading ?? "Questions fréquentes",
  miniTag: raw.miniTag ?? "Kinda Plugin",
  sourcePrefix: raw.sourcePrefix ?? "Source :",
  heroSecondary: raw.heroSecondary ?? site.nav[0].label,
  contactCta: raw.contactCta ?? contactNav.label,
  // Unit read out by screen readers on the Lilt mockup's Pitch and Character sliders (WEB-030).
  liltSemitones: raw.liltSemitones ?? "demi-tons",
  // First Tab stop of every page (WEB-038); it jumps to main#contenu.
  skipLink: raw.skipLink ?? "Aller au contenu",
  aria: {
    main: raw.aria?.main ?? "Principale",
    menu: raw.aria?.menu ?? "Menu",
    footer: raw.aria?.footer ?? "Pied de page",
  },
};

/** « Source : X ». Adds the colon when the key is given without one. */
export const sourceLine = (source: string) => {
  const p = ui.sourcePrefix.trim();
  return p ? `${p}${/:$/.test(p) ? "" : " :"} ${source}` : source;
};
