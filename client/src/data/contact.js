// Coordonnées (les libellés sont dans i18n/ sous t.contact). `externe` : lien vers un autre site,
// ouvert dans un nouvel onglet. L'e-mail et le téléphone s'ouvrent dans l'appli de l'appareil.
export const EMAIL = 'gwendolinedardari7@gmail.com';

export const COORDONNEES = [
  { id: 'email', href: `mailto:${EMAIL}`, texte: EMAIL, externe: false },
  { id: 'telephone', href: 'tel:+33750249632', texte: '07 50 24 96 32', externe: false },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/gwendoline-d-5338601ab/',
    texte: 'Gwendoline Dardari',
    externe: true,
  },
  { id: 'github', href: 'https://github.com/Gwendo8', texte: 'Gwendo8', externe: true },
];
