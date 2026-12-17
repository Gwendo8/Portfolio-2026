import BeyondSection from '../../components/beyond/BeyondSection.jsx';
import CareerSection from '../../components/career/CareerSection.jsx';
import ContactSection from '../../components/contact/ContactSection.jsx';
import AiSection from '../../components/ia/AiSection.jsx';
import HeroSection from '../../components/home/HeroSection.jsx';
import ProjectsSection from '../../components/projects/ProjectsSection.jsx';

// Page unique : toutes les sections, du haut en bas.
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <AiSection />
      <CareerSection />
      <BeyondSection />
      <ContactSection />
    </>
  );
}
