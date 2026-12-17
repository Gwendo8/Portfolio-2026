import { useEffect, useMemo, useState } from 'react';
import { ecrire, langueInitiale } from '../utils/preferences.js';
import { LanguageContext } from './LanguageContext.js';
import { CLE_LANGUE, TEXTES } from './langues.js';

// Fournit la langue et les textes à tout le site. Le choix est mémorisé.
export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(langueInitiale);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TEXTES[lang].meta.titre;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', TEXTES[lang].meta.description);
  }, [lang]);

  const valeur = useMemo(() => {
    // Mémorisée seulement quand la personne la change.
    const changer = (nouvelle) => {
      ecrire(CLE_LANGUE, nouvelle);
      setLang(nouvelle);
    };
    return { lang, setLang: changer, t: TEXTES[lang] };
  }, [lang]);
  return <LanguageContext.Provider value={valeur}>{children}</LanguageContext.Provider>;
}
