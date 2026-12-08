/**
 * French typography at render time (the copy in site.json stays as written):
 * - the space before « : ; ! ? » and inside « » becomes a no-break space, so a
 *   colon or question mark never starts a line;
 * - WEB-038: a narrow no-break space (U+202F) before « % » and between groups of
 *   thousands (« 82,6 % », « 1 000 »); a no-break space between a month and its year
 *   (« janvier 2025 »); a non-breaking hyphen (U+2011) in « dis-nous », « écris-moi »,
 *   « dis-toi », « -vous », so the pronoun never starts a line alone.
 */
export const NBSP = " ";
export const NNBSP = " ";
export const NBHY = "‑";
const MOIS = "janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre";
export const fr = (s: string) =>
  s
    .replace(/ +([:;!?»])/g, `${NBSP}$1`)
    .replace(/« +/g, `«${NBSP}`)
    .replace(/(\d)[   ]+%/g, `$1${NNBSP}%`)
    .replace(/(\d)[  ](?=\d{3}(?!\d))/g, `$1${NNBSP}`)
    .replace(new RegExp(`(^|[^\\p{L}])(${MOIS}) (?=\\d{4}(?!\\d))`, "giu"), `$1$2${NBSP}`)
    .replace(/(\p{L})-(nous|vous|toi|moi)(?!\p{L})/giu, `$1${NBHY}$2`);
