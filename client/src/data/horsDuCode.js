// Chiffres du tennis de table (les mots autour sont dans i18n/ sous t.hors).
export const POINTS = '1653';
export const CLASSEMENT = '280';
// Nom propre du club : même écriture en français et en anglais
export const CLUB = 'SAV TT Verdun';

// Inventaire des loisirs : le nom est un nom propre (même écriture en FR et en EN), l'image est
// décorative (fond de la case). `type` : « anime » ou « jeu » (libellés dans t.hors.types).
// `position` : cadrage de l'image dans la case. Pas de zoom : osu! en zoom ne montrait que du rose.
// Les espaces insécables (U+00A0) gardent « GTA 6 » et « Hunter × Hunter » d'un seul bloc.
export const LOISIRS = [
  { nom: 'Naruto', type: 'anime', image: '/img/loisir-naruto.jpg', position: '50% 25%' },
  { nom: 'Death Note', type: 'anime', image: '/img/loisir-deathnote.jpg', position: '50% 40%' },
  {
    nom: 'The Eminence in Shadow',
    type: 'anime',
    image: '/img/loisir-eminence.jpg',
    position: '50% 45%',
  },
  { nom: 'Hunter × Hunter', type: 'anime', image: '/img/loisir-hxh.jpg', position: '50% 30%' },
  { nom: 'osu!', type: 'jeu', image: '/img/loisir-osu.jpg', position: '50% 50%' },
  { nom: 'Fortnite', type: 'jeu', image: '/img/loisir-fortnite.jpg', position: '50% 50%' },
  { nom: 'GTA 6', type: 'jeu', image: '/img/loisir-gta6.jpg', position: '45% 40%' },
  { nom: 'Minecraft', type: 'jeu', image: '/img/loisir-minecraft.jpg', position: '55% 75%' },
];
