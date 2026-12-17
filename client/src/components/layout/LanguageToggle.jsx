import useLanguage from '../../hooks/i18n/useLanguage.js';
import { classeOutil } from './outil.js';

// Bouton « FR / EN » : la langue active est en gras et en menthe.
export default function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  const autre = lang === 'fr' ? 'en' : 'fr';

  return (
    <button
      type="button"
      className={classeOutil}
      lang={lang}
      aria-label={t.header.langue}
      onClick={() => setLang(autre)}
    >
      <span className={lang === 'fr' ? 'font-extrabold text-menthe-texte' : ''}>FR</span>
      {' / '}
      <span className={lang === 'en' ? 'font-extrabold text-menthe-texte' : ''}>EN</span>
    </button>
  );
}
