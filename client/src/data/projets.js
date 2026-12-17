// Données communes des projets (hors textes) : années, liens et images.
// Les textes (descriptions, domaines, descriptions alternatives des images) sont dans i18n/fr.js et en.js,
// sous la même clé `id`. `visuel` choisit la mise en page de la face avant : « duo » (ordinateur + 2 téléphones),
// « ecrans » (3 téléphones) ou « logo » (autocollant).

export const PROJETS = [
  {
    id: 'platine',
    nom: 'Platine',
    annee: 2026,
    lien: 'https://platine.gwendo.fr',
    typeLien: 'ligne',
    visuel: 'duo',
    images: [
      '/img/platine-ajouter.jpg',
      '/img/platine-tel-ajouter.jpg',
      '/img/platine-tel-lecteur.jpg',
    ],
  },
  {
    id: 'mijote',
    nom: 'Mijote',
    annee: 2026,
    lien: 'https://mijote.gwendo.fr',
    typeLien: 'ligne',
    visuel: 'duo',
    images: [
      '/img/mijote-recette.jpg',
      '/img/mijote-tel-assiette.jpg',
      '/img/mijote-tel-planning.jpg',
    ],
  },
  {
    id: 'iakit',
    nom: 'ia-kit',
    annee: 2026,
    lien: 'https://github.com/Gwendo8/ia',
    typeLien: 'code',
    visuel: 'logo',
    images: ['/img/claude.png'],
  },
  {
    id: 'sneakai',
    nom: 'SneakAI',
    annee: 2025,
    lien: 'https://github.com/Gwendo8/ia-chaussure',
    typeLien: 'code',
    visuel: 'ecrans',
    images: ['/img/sneakai-home.jpg', '/img/sneakai-analyse.jpg', '/img/sneakai-histo.jpg'],
  },
];

// Du plus récent au plus ancien.
export const AUTRES_PROJETS = [
  {
    id: 'reunigo',
    nom: 'ReuniGo',
    annee: 2025,
    lien: 'https://reunigo.netlify.app/',
    typeLien: 'ligne',
  },
  {
    id: 'animedeck',
    nom: 'AnimeDeck',
    annee: 2024,
    lien: 'https://github.com/Gwendo8/projet-carte-ionic',
    typeLien: 'code',
  },
  {
    id: 'bubbleup',
    nom: 'Bubble Up',
    annee: 2022,
    lien: 'https://bubblegamegwendo.netlify.app/',
    typeLien: 'ligne',
  },
  {
    id: 'piano',
    nom: 'Piano',
    annee: 2022,
    lien: 'https://pianogwendo.netlify.app/',
    typeLien: 'ligne',
  },
];
