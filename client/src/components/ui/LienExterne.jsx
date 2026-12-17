import useLanguage from '../../hooks/i18n/useLanguage.js';

// Lien vers un autre site : s'ouvre dans un nouvel onglet (choix de l'utilisatrice),
// et le lecteur d'écran l'annonce grâce au texte masqué « (nouvel onglet) ».
export default function LienExterne({ href, className, children }) {
  const { t } = useLanguage();
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only">{` ${t.commun.nouvelOnglet}`}</span>
    </a>
  );
}
