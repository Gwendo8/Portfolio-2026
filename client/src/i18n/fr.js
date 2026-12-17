// Textes du site en français. Même forme que en.js (un test le vérifie).
// Espaces et traits d'union insécables écrits en séquences d'échappement (voir « \u00A0 » et « \u2011 »).
const fr = {
  meta: {
    titre: 'Gwendoline Dardari — Développeuse web et DevOps',
    description:
      'Portfolio de Gwendoline Dardari : applis web de A à Z, équipe d’agents IA, parcours et projets.',
  },
  header: {
    signature: 'Gwendoline D.',
    menuLabel: 'Sections',
    menu: {
      projets: 'Projets',
      ia: 'Spécialité IA',
      parcours: 'Parcours',
      hors: 'Hors du code',
      contact: 'Contact',
    },
    langue: 'Langue : français. Passer en anglais',
    theme: 'Thème',
    themeLabel: 'Changer de thème',
  },
  hero: {
    prenom: 'Gwendoline',
    nom: 'Dardari',
    situation: ['Alternante DevOps chez M‑Energies', 'En mastère au CESI'],
    accroche:
      'Je crée des applis web de A à Z, avec une équipe d’agents IA que j’ai construite moi‑même.',
    voirProjets: 'Voir mes projets',
    contact: 'Me contacter',
    portraitAlt: 'Portrait de Gwendoline',
  },
  sections: {
    projets: {
      titre: 'Mes projets',
      chapeau:
        'Clique sur une photo pour la retourner : derrière, ce que fait l’appli et où la voir.',
    },
    ia: {
      titre: 'Ma spécialité IA',
      chapeau:
        'J’ai construit ia-kit, ma boîte à outils pour coder avec l’IA : une équipe d’agents, des commandes, des outils et des gardiens qui veillent tout seuls.',
    },
    parcours: {
      titre: 'Parcours',
      chapeau: 'Mes postes, du plus récent au plus ancien. Fais défiler : la balle suit l’échange.',
    },
    hors: {
      titre: 'Hors du code',
      chapeau: 'Le tennis de table, en compétition. Et des animés, et des jeux vidéo.',
    },
    contact: {
      titre: 'Contact',
      chapeau: 'Le plus simple : un mail.',
    },
  },
  notFound: {
    titre: 'Page introuvable',
    texte: 'Cette page n’existe pas (ou plus). Le carnet continue sur la page d’accueil.',
    retour: 'Retour à l’accueil',
  },
};

export default fr;
