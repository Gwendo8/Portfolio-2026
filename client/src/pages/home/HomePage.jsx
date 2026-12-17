import AiSection from '../../components/ia/AiSection.jsx';
import HeroSection from '../../components/home/HeroSection.jsx';
import ProjectsSection from '../../components/projects/ProjectsSection.jsx';
import Section from '../../components/ui/Section.jsx';
import useLanguage from '../../hooks/i18n/useLanguage.js';

// Sections encore vides, remplies par le bloc 3 : pour chacune, remplacer la ligne
// ci-dessous par son composant (ex. <CareerSection />) dans le rendu.
const SECTIONS_A_VENIR = ['parcours', 'hors', 'contact'];

// Page unique : toutes les sections, du haut en bas.
export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <AiSection />
      {SECTIONS_A_VENIR.map((id) => (
        <Section key={id} id={id} titre={t.sections[id].titre} chapeau={t.sections[id].chapeau} />
      ))}
    </>
  );
}
