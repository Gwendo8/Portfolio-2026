import { PROJETS } from '../../data/projets.js';
import useLanguage from '../../hooks/i18n/useLanguage.js';
import Section from '../ui/Section.jsx';
import OtherProjects from './OtherProjects.jsx';
import ProjectCard from './ProjectCard.jsx';

// Section « Mes projets » : 4 cartes à retourner (4 colonnes, 2 sous 1020 px, 1 centrée sous 560 px), puis les autres projets.
export default function ProjectsSection() {
  const { t } = useLanguage();

  return (
    <Section id="projets" titre={t.sections.projets.titre} chapeau={t.sections.projets.chapeau}>
      <div className="grid grid-cols-4 gap-x-[26px] gap-y-[34px] max-[1021px]:grid-cols-2 max-[561px]:mx-auto max-[561px]:max-w-[320px] max-[561px]:grid-cols-1">
        {PROJETS.map((projet) => (
          <ProjectCard key={projet.id} projet={projet} />
        ))}
      </div>
      <OtherProjects />
    </Section>
  );
}
