import { useEffect, useState } from 'react';
import { CLE_THEME, ecrire, themeInitial } from '../../utils/preferences.js';

// Thème clair ou sombre, appliqué par data-theme sur <html> et mémorisé.
export default function useTheme() {
  const [theme, setTheme] = useState(themeInitial);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Mémorisé seulement quand la personne clique (pas pour ?theme=dark, réservé aux captures).
  const basculer = () => {
    const suivant = theme === 'dark' ? 'light' : 'dark';
    ecrire(CLE_THEME, suivant);
    setTheme(suivant);
  };
  return { theme, basculer };
}
