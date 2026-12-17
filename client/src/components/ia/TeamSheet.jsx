import useLanguage from '../../hooks/i18n/useLanguage.js';

// Feuille d'équipe : tableau des agents d'ia-kit (le premier est le chef, « capitaine »).
export default function TeamSheet() {
  const { t } = useLanguage();
  const { equipe } = t.ia;
  const cellule = 'border-b border-emplacement py-2.5 pr-2 align-top';

  return (
    <div className="bg-panneau px-[clamp(16px,4vw,34px)] py-[26px] shadow-papier">
      <h3 className="m-0 mb-3 flex flex-wrap items-baseline gap-x-2.5 text-[20px] font-bold text-encre">
        {equipe.titre}{' '}
        <span className="font-manuscrit text-[30px] leading-none text-menthe-texte">
          {equipe.effectif}
        </span>
      </h3>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th
              scope="col"
              className="border-b-2 border-encre pr-2 pb-2 text-left text-sm font-semibold text-doux"
            >
              {equipe.colPoste}
            </th>
            <th
              scope="col"
              className="border-b-2 border-encre pr-2 pb-2 text-left text-sm font-semibold text-doux"
            >
              {equipe.colRole}
            </th>
          </tr>
        </thead>
        <tbody>
          {equipe.lignes.map((ligne, i) => (
            <tr key={ligne.poste}>
              <th
                scope="row"
                className={`${cellule} w-[38%] pr-[22px] text-left font-extrabold text-encre max-[421px]:w-auto max-[421px]:pr-3`}
              >
                {ligne.poste}
                {i === 0 && (
                  <span className="block font-manuscrit text-xl leading-none font-bold text-menthe-texte">
                    {equipe.capitaine}
                  </span>
                )}
              </th>
              <td className={cellule}>{ligne.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
