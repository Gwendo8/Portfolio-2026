import useLanguage from '../../hooks/i18n/useLanguage.js';
import LanguageToggle from './LanguageToggle.jsx';
import ThemeToggle from './ThemeToggle.jsx';

// Sections du menu : l'identifiant est celui de l'ancre ET la clé du texte (fr.js / en.js).
const SECTIONS = ['projets', 'ia', 'parcours', 'hors', 'contact'];

// En-tête collé en haut : signature, menu (masqué sous 860 px), langue et thème.
export default function Header() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-5 border-b-2 border-encre bg-fond/92 backdrop-blur-xs">
      <div className="mx-auto flex min-h-[60px] max-w-[1240px] items-center gap-4 px-5 max-xs:gap-2">
        <a
          href="#accueil"
          className="mr-auto font-manuscrit text-[28px] leading-none font-bold whitespace-nowrap text-encre no-underline max-xs:text-2xl"
        >
          {t.header.signature}
        </a>
        <nav aria-label={t.header.menuLabel} className="flex gap-5 max-[861px]:hidden">
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-[15px] font-semibold text-encre no-underline hover:underline hover:decoration-menthe hover:decoration-wavy hover:underline-offset-[5px]"
            >
              {t.header.menu[id]}
            </a>
          ))}
        </nav>
        <div className="flex gap-2">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
