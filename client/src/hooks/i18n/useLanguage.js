import { useContext } from 'react';
import { LanguageContext } from '../../i18n/LanguageContext.js';

// { lang, setLang, t } : la langue active, son changement, et les textes de cette langue.
export default function useLanguage() {
  const contexte = useContext(LanguageContext);
  if (!contexte) throw new Error('useLanguage doit être utilisé dans <LanguageProvider>');
  return contexte;
}
