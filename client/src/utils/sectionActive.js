// Trouve la section en cours de lecture : la dernière dont le haut est passé au-dessus de la ligne
// de lecture. En bas de page, c'est la dernière section (le contact est trop court pour atteindre
// la ligne). Avant la première section (accueil), aucune : renvoie null.
// `sections` : [{ id, haut }] dans l'ordre de la page, `haut` mesuré depuis le haut de la fenêtre.
export function trouverSectionActive(sections, ligne, enBas) {
  if (sections.length === 0) return null;
  if (enBas) return sections[sections.length - 1].id;
  let active = null;
  for (const { id, haut } of sections) {
    if (haut <= ligne) active = id;
  }
  return active;
}
