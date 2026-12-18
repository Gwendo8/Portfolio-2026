import useLanguage from '../../hooks/i18n/useLanguage.js';
import useSectionActive from '../../hooks/layout/useSectionActive.js';
import LanguageToggle from './LanguageToggle.jsx';
import MenuSections from './MenuSections.jsx';
import ThemeToggle from './ThemeToggle.jsx';

// Sections du menu : l'identifiant est celui de l'ancre ET la clé du texte (fr.js / en.js).
const SECTIONS = ['projets', 'ia', 'parcours', 'hors', 'contact'];

// En-tête collé en haut : signature, menu (onglets sur une deuxième ligne sous 860 px), langue et thème.
export default function Header() {
  const { t } = useLanguage();
  const active = useSectionActive(SECTIONS);

  return (
    <header className="sticky top-0 z-5 border-b-2 border-encre bg-fond/92 backdrop-blur-xs">
      <div className="mx-auto flex min-h-[60px] max-w-[1240px] flex-wrap items-center gap-x-4 px-5 max-[861px]:pt-3 max-xs:gap-x-2">
        <a
          href="#accueil"
          className="mr-auto font-manuscrit text-[28px] leading-none font-bold whitespace-nowrap text-encre no-underline max-xs:text-2xl"
        >
          {t.header.signature}
        </a>
        <MenuSections
          sections={SECTIONS}
          active={active}
          libelles={t.header.menu}
          label={t.header.menuLabel}
        />
        <div className="flex gap-2">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
