// Coordonnées (les libellés sont dans i18n/ sous t.contact). `externe` : lien vers un autre site,
// ouvert dans un nouvel onglet. Le téléphone s'ouvre dans l'appli de l'appareil.
export const EMAIL = 'gwendolinedardari7@gmail.com';

// Petits liens sous les boutons. `texte` : affiché tel quel ; sinon le libellé vient de t.contact[id].
export const PETITS_LIENS = [
  { id: 'telephone', href: 'tel:+33750249632', texte: '07 50 24 96 32', externe: false },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/gwendoline-d-5338601ab/',
    texte: null,
    externe: true,
  },
  { id: 'github', href: 'https://github.com/Gwendo8', texte: null, externe: true },
];
