// Bouton d'action (un lien qui a l'allure d'un bouton) : variante « plein » ou « trait » (DESIGN.md, section 6).
export default function Button({ href, variante = 'plein', children }) {
  const classe = variante === 'plein' ? 'btn btn-plein' : 'btn btn-trait';
  return (
    <a className={classe} href={href}>
      {children}
    </a>
  );
}
