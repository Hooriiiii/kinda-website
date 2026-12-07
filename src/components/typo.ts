/**
 * French typography at render time (the copy in site.json stays as written):
 * the space before « : ; ! ? » and inside « » becomes a no-break space, so a
 * colon or question mark never starts a line.
 */
export const NBSP = " ";
export const fr = (s: string) =>
  s.replace(/ +([:;!?»])/g, `${NBSP}$1`).replace(/« +/g, `«${NBSP}`);
