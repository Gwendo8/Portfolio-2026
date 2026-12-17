// Un post-it d'une famille d'éléments d'ia-kit (commandes, outils, gardiens).
// `position` (0, 1, 2) choisit la couleur et l'inclinaison : or, blanc, menthe.
const STYLES = [
  { fond: 'bg-or text-sur-or rotate-[1.5deg]', nombre: 'text-sur-or', exemples: '' },
  {
    fond: 'bg-panneau -rotate-[1.2deg]',
    nombre: 'text-menthe-texte',
    exemples: 'text-menthe-texte',
  },
  { fond: 'bg-menthe text-sur-menthe rotate-1', nombre: 'text-sur-menthe', exemples: '' },
];

export default function FamilyNote({ position, nombre, textes }) {
  const style = STYLES[position];
  const couleurTitre = position === 1 ? '' : style.nombre;

  return (
    <div className={`px-5 pt-[18px] pb-5 shadow-papier ${style.fond}`}>
      <h3
        className={`m-0 mb-3 flex flex-wrap items-baseline gap-x-2.5 text-[20px] font-bold ${couleurTitre || 'text-encre'}`}
      >
        <span className={`font-manuscrit text-[30px] leading-none ${style.nombre}`}>{nombre}</span>{' '}
        {textes.nom}
      </h3>
      <p className="m-0 leading-[1.45]">{textes.texte}</p>
      <p
        className={`m-0 mt-2 font-manuscrit text-[21px] leading-[1.2] font-bold ${style.exemples}`}
      >
        {textes.exemples}
      </p>
    </div>
  );
}
