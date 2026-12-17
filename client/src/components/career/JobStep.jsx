// Une étape de la piste : un poste, avec sa date, son lieu éventuel et ses missions.
// `droite` : l'étape est à droite de la piste (sinon à gauche) ; en téléphone, toutes sont à droite.
export default function JobStep({ poste, droite }) {
  const cote = droite ? 'ml-auto' : 'mr-auto text-right max-[701px]:mr-0 max-[701px]:text-left';
  const pastille = droite ? 'left-[-68px]' : 'right-[-68px]';

  return (
    <li
      className={`relative w-[calc(50%-60px)] pb-11 max-[701px]:ml-12 max-[701px]:w-auto ${cote}`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-3 size-3 rounded-full border-3 border-menthe-texte bg-fond max-[701px]:right-auto max-[701px]:left-[-42px] ${pastille}`}
      />
      <div className="font-manuscrit text-[26px] leading-[1.2] font-bold text-menthe-texte">
        {poste.date}
      </div>
      <h3 className="mt-0.5 mb-0.5 text-[21px] leading-[1.25] font-bold text-encre">
        {poste.titre}
      </h3>
      {poste.lieu && <p className="m-0 text-doux">{poste.lieu}</p>}
      <ul className="m-0 mt-1.5 flex list-none flex-col gap-1 p-0 text-[15px] leading-[1.45] text-doux">
        {poste.missions.map((mission) => (
          <li key={mission}>{mission}</li>
        ))}
      </ul>
    </li>
  );
}
