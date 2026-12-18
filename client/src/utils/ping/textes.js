// Remplace les {mots} d'un texte par leurs valeurs : remplir('{n} hits', { n: 3 }) → '3 hits'.
export function remplir(texte, valeurs) {
  return texte.replace(/\{(\w+)\}/g, (_, cle) => String(valeurs[cle] ?? ''));
}

// Accord de « échange » / « hit » : en français 0 et 1 sont au singulier, en anglais seulement 1.
export function accordN(lang, n) {
  return lang === 'fr' ? n < 2 : n === 1;
}

// Phrase de fin de l'échange : « 12 échanges. » ou « 12 échanges, nouveau record. »
export function phraseEchange(textes, lang, n, record) {
  const base = remplir(accordN(lang, n) ? textes.un : textes.plusieurs, { n });
  return base + (record ? textes.record : textes.point);
}

// Titre de fin de l'échange : moins de 5, de 5 à 14, 15 et plus
export function titreEchange(textes, n) {
  return textes.finTitres[n < 5 ? 0 : n < 15 ? 1 : 2];
}
