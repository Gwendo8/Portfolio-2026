import HeroSection from '../../components/home/HeroSection.jsx';
import Section from '../../components/ui/Section.jsx';
import useLanguage from '../../hooks/i18n/useLanguage.js';

// Sections encore vides, remplies par les blocs 2 et 3 : pour chacune, remplacer la ligne
// ci-dessous par son composant (ex. <ProjectsSection />) dans le rendu.
const SECTIONS_A_VENIR = ['projets', 'ia', 'parcours', 'hors', 'contact'];

// Page unique : toutes les sections, du haut en bas.
export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <HeroSection />
      {SECTIONS_A_VENIR.map((id) => (
        <Section key={id} id={id} titre={t.sections[id].titre} chapeau={t.sections[id].chapeau} />
      ))}
    </>
  );
}
