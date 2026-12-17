// Un diplôme épinglé : étiquette de niveau, dates, intitulé et lieu.
// `index` : le sens de l'inclinaison alterne d'une fiche à l'autre.
export default function DegreeCard({ diplome, index }) {
  const penche = index % 2 === 0 ? '-rotate-[1.4deg]' : 'rotate-[1.1deg]';

  return (
    <li
      className={`relative flex flex-col gap-0.5 bg-panneau px-3.5 pt-[22px] pb-4 shadow-papier ${penche}`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-[9px] left-1/2 h-5 w-[70px] -translate-x-1/2 -rotate-3 bg-scotch"
      />
      <span className="mb-1.5 self-start rounded-md bg-menthe px-2.5 py-0.5 text-[15px] font-extrabold text-sur-menthe">
        {diplome.niveau}
      </span>
      <div className="font-manuscrit text-[22px] leading-[1.2] font-bold text-menthe-texte">
        {diplome.date}
      </div>
      <h4 className="my-0.5 text-xl leading-[1.25] font-bold text-encre">{diplome.titre}</h4>
      <p className="m-0 text-[15px] leading-[1.4] text-doux">{diplome.lieu}</p>
    </li>
  );
}
