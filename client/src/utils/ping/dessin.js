// Dessin de la table (canvas), tel qu'il est décrit dans DESIGN.md, « Table ». Aucune logique de jeu :
// on lit l'état du moteur et on dessine. Les textes viennent du moteur (donc de la langue courante).

function raquette(ctx, C, r, x, y, couleur, versLeHaut) {
  ctx.fillStyle = C.encre;
  ctx.fillRect(x - r * 0.22, versLeHaut ? y - r * 1.6 : y + r * 0.7, r * 0.44, r * 0.9);
  ctx.fillStyle = couleur;
  ctx.strokeStyle = C.encre;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function balle(ctx, C, x, y, rayon) {
  ctx.fillStyle = C.balle;
  ctx.beginPath();
  ctx.arc(x, y, rayon, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff'; // reflet, identique dans les deux thèmes (DESIGN.md)
  ctx.beginPath();
  ctx.arc(x - rayon * 0.35, y - rayon * 0.35, rayon * 0.3, 0, Math.PI * 2);
  ctx.fill();
}

// Texte sur la table, lisible sur la menthe : encre épaisse avec un contour blanc
function ecrire(ctx, texte, x, y, taille, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.font = `700 ${taille}px Caveat, cursive`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#fff';
  ctx.strokeText(texte, 0, 0);
  ctx.fillStyle = '#14213d';
  ctx.fillText(texte, 0, 0);
  ctx.restore();
}

// Hauteur imaginaire de la balle : elle monte, retombe sur la moitié d'en face, rebondit
export function hauteur(jeu) {
  if (jeu.etat !== 'jeu') return 0;
  const { b, yElle, yVous } = jeu;
  const p = b.vy > 0 ? (b.y - yElle) / (yVous - yElle) : (yVous - b.y) / (yVous - yElle);
  return p < 0.72 ? Math.sin((Math.PI * p) / 0.72) : 0.45 * Math.sin((Math.PI * (p - 0.72)) / 0.28);
}

export function dessiner(ctx, jeu, C) {
  const { W, H, marge: m, b, br, r } = jeu;
  ctx.clearRect(0, 0, W, H);

  // Table : menthe, lignes blanches, filet au milieu (qui dépasse de 6 px de chaque côté)
  ctx.fillStyle = C.menthe;
  ctx.fillRect(m, m, W - 2 * m, H - 2 * m);
  ctx.strokeStyle = C['jeu-ligne'];
  ctx.lineWidth = 3;
  ctx.strokeRect(m + 1.5, m + 1.5, W - 2 * m - 3, H - 2 * m - 3);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(W / 2, m);
  ctx.lineTo(W / 2, H - m);
  ctx.stroke();
  ctx.fillStyle = C.encre;
  ctx.fillRect(m - 6, H / 2 - 3, W - 2 * m + 12, 6);

  raquette(ctx, C, r, jeu.ox, jeu.yElle, C['jeu-noir'], true);
  raquette(ctx, C, r, jeu.px ?? W / 2, jeu.yVous, C['jeu-rouge'], false);

  // Ombre puis balle, plus grosse quand elle est « haute »
  const h = hauteur(jeu);
  ctx.fillStyle = C['jeu-ombre'];
  ctx.beginPath();
  ctx.arc(b.x + h * 8, b.y + h * 10, br, 0, Math.PI * 2);
  ctx.fill();
  balle(ctx, C, b.x, b.y, br * (1 + h * 0.5));

  const { textes } = jeu;
  if (jeu.etat === 'pause' && jeu.dernier)
    ecrire(
      ctx,
      jeu.dernier === 'vous' ? textes.pointVous : textes.pointMoi,
      W / 2,
      H * 0.32,
      30,
      -0.05,
    );
  if (jeu.etat === 'service')
    ecrire(
      ctx,
      jeu.format === 'tel' ? textes.servirTel : textes.servirOrdi,
      W / 2,
      H * 0.68,
      24,
      -0.03,
    );
}
