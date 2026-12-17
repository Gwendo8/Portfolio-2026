import { FAMILLES, LIEN_CARTE_IAKIT } from '../../data/ia.js';
import useLanguage from '../../hooks/i18n/useLanguage.js';
import Button from '../ui/Button.jsx';
import Section from '../ui/Section.jsx';
import FamilyNote from './FamilyNote.jsx';
import TeamSheet from './TeamSheet.jsx';

// Section « Ma spécialité IA » : feuille d'équipe à gauche, trois post-it à droite,
// puis la phrase clé et le bouton vers la carte d'ia-kit.
export default function AiSection() {
  const { t } = useLanguage();
  const { regle } = t.ia;

  return (
    <Section id="ia" titre={t.sections.ia.titre} chapeau={t.sections.ia.chapeau}>
      <div className="grid grid-cols-[1.5fr_1fr] items-start gap-x-12 gap-y-10 max-[861px]:grid-cols-1 max-[861px]:gap-8">
        <TeamSheet />
        <div className="flex flex-col gap-[26px] pt-2 max-[861px]:pt-0">
          {FAMILLES.map((famille, i) => (
            <FamilyNote
              key={famille.id}
              position={i}
              nombre={famille.nombre}
              textes={t.ia.familles[famille.id]}
            />
          ))}
        </div>
        <div className="col-span-full flex flex-wrap items-center justify-between gap-x-10 gap-y-6 pt-2">
          <p className="m-0 max-w-[32ch] text-[clamp(22px,2.6vw,32px)] leading-[1.3] font-bold text-encre">
            {regle.debut} <span className="surligne">{regle.surligne}</span>
            <span className="mt-2.5 block font-manuscrit text-[26px] text-menthe-texte">
              {regle.note}
            </span>
          </p>
          <Button href={LIEN_CARTE_IAKIT} externe>
            {t.ia.bouton}
          </Button>
        </div>
      </div>
    </Section>
  );
}
