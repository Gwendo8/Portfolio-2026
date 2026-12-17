import { useRef } from 'react';
import { DIPLOMES, POSTES } from '../../data/parcours.js';
import useLanguage from '../../hooks/i18n/useLanguage.js';
import useScrollProgress from '../../hooks/career/useScrollProgress.js';
import Section from '../ui/Section.jsx';
import DegreeCard from './DegreeCard.jsx';
import JobStep from './JobStep.jsx';

// Section « Parcours » : la piste des postes (étapes en alternance gauche / droite, balle de ping
// qui descend avec le défilement), puis les diplômes épinglés du plus ancien au plus récent.
export default function CareerSection() {
  const { t } = useLanguage();
  const { sections, parcours } = t;
  const pisteRef = useRef(null);
  useScrollProgress(pisteRef);

  return (
    <Section id="parcours" titre={sections.parcours.titre} chapeau={sections.parcours.chapeau}>
      <div ref={pisteRef} className="relative">
        <span
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-1/2 w-[3px] -translate-x-1/2 bg-[repeating-linear-gradient(var(--menthe-texte)_0_10px,transparent_10px_16px)] max-[701px]:left-3"
        />
        <div aria-hidden="true" className="balle" />
        <ol className="m-0 list-none p-0">
          {POSTES.map((id, i) => (
            <JobStep key={id} poste={parcours.postes[id]} droite={i % 2 === 0} />
          ))}
        </ol>
      </div>

      <h3 className="mt-2 mb-[18px] text-[26px] font-bold text-encre">{parcours.formation}</h3>
      <ul className="m-0 grid list-none grid-cols-5 gap-[18px] p-0 max-[1001px]:grid-cols-2 max-[521px]:grid-cols-1">
        {DIPLOMES.map((id, i) => (
          <DegreeCard key={id} diplome={parcours.diplomes[id]} index={i} />
        ))}
      </ul>
    </Section>
  );
}
