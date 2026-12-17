import { AUTRES_PROJETS } from '../../data/projets.js';
import useLanguage from '../../hooks/i18n/useLanguage.js';
import LienExterne from '../ui/LienExterne.jsx';

// Liste « Autres projets » : année en tête de ligne, description, lien à droite.
export default function OtherProjects() {
  const { t } = useLanguage();
  const { autres } = t.projets;

  return (
    <div className="mt-16">
      <h3 className="m-0 mb-2.5 text-[22px] font-bold text-encre">{autres.titre}</h3>
      <ul className="m-0 grid list-none grid-cols-2 gap-x-10 p-0 max-[861px]:grid-cols-1">
        {AUTRES_PROJETS.map((p) => (
          <li
            key={p.id}
            className="grid grid-cols-[160px_1fr_auto] items-baseline gap-3.5 border-t-2 border-encre py-3 max-[521px]:grid-cols-[1fr_auto]"
          >
            <b className="text-encre">
              <time
                dateTime={String(p.annee)}
                className="inline-block w-11 text-sm font-bold text-doux tabular-nums"
              >
                {p.annee}
              </time>
              {p.nom}
            </b>
            <span className="text-doux max-[521px]:order-3 max-[521px]:col-span-full">
              {autres.descriptions[p.id]}
            </span>
            <LienExterne href={p.lien} className="font-bold underline">
              {p.typeLien === 'code' ? autres.code : autres.enLigne}
            </LienExterne>
          </li>
        ))}
      </ul>
    </div>
  );
}
