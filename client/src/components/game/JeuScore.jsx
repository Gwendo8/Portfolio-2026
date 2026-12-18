// Ligne de score sous les onglets : un côté à gauche, un côté à droite, et au match « premier à 5 »
// au milieu. `sert` (« gauche » ou « droite ») : la balle orange est posée devant celui qui sert.
// Pas de zone `aria-live` ici : à l'échange elle parlerait à chaque frappe (voir JeuModal).
export default function JeuScore({ gauche, droite, milieu = '', sert = null }) {
  return (
    <div className="jeu-score">
      <p className="jeu-cote" data-sert={sert === 'gauche'}>
        <span>{gauche.libelle}</span>
        <b>{gauche.valeur}</b>
      </p>
      <p className="jeu-milieu">{milieu}</p>
      <p className="jeu-cote" data-sert={sert === 'droite'}>
        <span>{droite.libelle}</span>
        <b>{droite.valeur}</b>
      </p>
    </div>
  );
}
