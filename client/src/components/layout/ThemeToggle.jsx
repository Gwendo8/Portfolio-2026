import useLanguage from '../../hooks/i18n/useLanguage.js';
import useTheme from '../../hooks/theme/useTheme.js';
import { classeOutil } from './outil.js';

// Bouton « Thème » : bascule clair / sombre.
export default function ThemeToggle() {
  const { t } = useLanguage();
  const { theme, basculer } = useTheme();

  return (
    <button
      type="button"
      className={classeOutil}
      aria-label={t.header.themeLabel}
      aria-pressed={theme === 'dark'}
      onClick={basculer}
    >
      {t.header.theme}
    </button>
  );
}
