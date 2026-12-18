import { CLASSEMENT, CLUB, LOISIRS, POINTS } from '../../data/horsDuCode.js';
import useLanguage from '../../hooks/i18n/useLanguage.js';
import BoutonRaquette from '../game/BoutonRaquette.jsx';
import Section from '../ui/Section.jsx';
import HobbyCase from './HobbyCase.jsx';
import StatBox from './StatBox.jsx';

// Section « Hors du code » : la photo de ping scotchée, et le panneau « quêtes annexes »
// (chiffres en cases, inventaire des loisirs en images).
export default function BeyondSection() {
  const { t } = useLanguage();
  const { hors } = t;

  return (
    <Section id="hors" titre={t.sections.hors.titre} chapeau={t.sections.hors.chapeau}>
      <div className="grid grid-cols-2 items-center gap-12 max-[761px]:grid-cols-1 max-[761px]:gap-10">
        <figure className="scotch-photo relative m-0 aspect-square -rotate-2 bg-panneau px-3 pt-3 pb-[46px] shadow-papier max-[761px]:max-w-[380px]">
          <img
            src="/img/ping-3.jpg"
            alt={hors.photoAlt}
            className="block h-full w-full object-cover"
          />
          <figcaption className="absolute inset-x-0 bottom-2 text-center font-manuscrit text-[22px] font-bold text-encre">
            {hors.legende}
          </figcaption>
        </figure>

        <div className="relative flex flex-col gap-3 rounded-[14px] border-3 border-encre bg-panneau p-[clamp(20px,4vw,34px)] shadow-[0_6px_0_var(--encre)]">
          <p
            aria-hidden="true"
            className="absolute -top-5 right-4 m-0 rotate-[9deg] rounded-lg border-3 border-menthe-texte bg-panneau px-2.5 py-1 text-center text-[15px] leading-[1.2] font-extrabold text-menthe-texte"
          >
            {hors.tampon[0]}
            <br />
            {hors.tampon[1]}
          </p>
          <p className="m-0 font-manuscrit text-[25px] leading-[1.2] font-bold text-menthe-texte">
            {hors.note}
          </p>
          <h3 className="m-0 text-[26px] leading-[1.2] font-bold text-encre">{hors.titre}</h3>
          <dl className="m-0 flex flex-col gap-2.5">
            <StatBox libelle={hors.points}>{POINTS}</StatBox>
            <StatBox libelle={hors.classement}>
              {CLASSEMENT}
              <sup className="text-[0.5em]">{hors.rang.exposant}</sup>{' '}
              <small className="text-xl font-bold tracking-normal">{hors.rang.precision}</small>
            </StatBox>
            <StatBox libelle={hors.club} petit>
              {CLUB}
            </StatBox>
          </dl>
          <BoutonRaquette variante="panneau" />
          <div>
            <h4 className="m-0 mb-2 flex items-baseline justify-between text-[15px] font-bold tracking-[0.08em] text-doux uppercase">
              {hors.inventaire}
              <small className="text-sm font-semibold tracking-normal normal-case">
                {LOISIRS.length} / {LOISIRS.length}
              </small>
            </h4>
            <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0 min-[1021px]:grid-cols-4">
              {LOISIRS.map((loisir) => (
                <HobbyCase key={loisir.nom} {...loisir} typeLibelle={hors.types[loisir.type]} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
