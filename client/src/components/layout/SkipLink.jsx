import useLanguage from '../../hooks/i18n/useLanguage.js';

// Lien d'évitement : invisible, il apparaît au focus clavier (première touche Tab) et mène au contenu.
export default function SkipLink() {
  const { t } = useLanguage();

  return (
    <a
      href="#contenu"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-10 focus:rounded-[10px] focus:border-2 focus:border-encre focus:bg-or focus:px-4 focus:py-2.5 focus:font-bold focus:text-sur-or focus:no-underline"
    >
      {t.header.evitement}
    </a>
  );
}
