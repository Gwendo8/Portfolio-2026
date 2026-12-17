import LienExterne from './LienExterne.jsx';

// Bouton d'action (un lien qui a l'allure d'un bouton) : variante « plein » ou « trait » (DESIGN.md, section 6).
// `externe` : lien vers un autre site, ouvert dans un nouvel onglet.
export default function Button({ href, variante = 'plein', externe = false, children }) {
  const classe = variante === 'plein' ? 'btn btn-plein' : 'btn btn-trait';
  if (externe) {
    return (
      <LienExterne className={classe} href={href}>
        {children}
      </LienExterne>
    );
  }
  return (
    <a className={classe} href={href}>
      {children}
    </a>
  );
}
