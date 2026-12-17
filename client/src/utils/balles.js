// Calcule la pile de balles de ping de la section Contact : un petit tas, plus haut au centre,
// qui s'adapte à la largeur de sa zone. Même calcul que la maquette (design/variantes/contact.html).
// Chaque balle : taille `t`, position gauche `l`, hauteur `b`, retard de chute `d` (secondes), `blanche`.
export function calculerBalles(largeur) {
  if (!largeur || largeur <= 0) return [];
  const t = largeur < 520 ? 26 : 34;
  const rangs = largeur < 520 ? 3 : 4;
  const balles = [];
  for (let r = 0; r < rangs; r++) {
    // chaque rang repose dans les creux du rang du dessous : décalé d'une demi-balle, plus court
    const longueur = largeur * (0.92 - r * 0.2);
    const nb = Math.floor(longueur / t) - (r % 2);
    const depart = (largeur - nb * t) / 2;
    for (let i = 0; i < nb; i++) {
      const bouge = ((i * 13 + r * 7) % 7) - 3; // petit désordre, toujours le même
      balles.push({
        id: `${r}-${i}`,
        t: t - ((i + r) % 3) * 2,
        l: depart + i * t + bouge,
        b: Math.round(r * t * 0.82) + Math.abs(bouge),
        d: Number((r * 0.2 + ((i * 37) % 11) * 0.04).toFixed(2)),
        blanche: (i * 5 + r * 3) % 11 === 4,
      });
    }
  }
  return balles;
}
