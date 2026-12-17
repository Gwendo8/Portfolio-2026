// Textes du site en français. Même forme que en.js (un test le vérifie).
// Espaces et traits d'union insécables écrits en séquences d'échappement (voir « \u00A0 » et « \u2011 »).
const fr = {
  meta: {
    titre: 'Gwendoline Dardari — Développeuse web et DevOps',
    description:
      'Portfolio de Gwendoline Dardari : applis web de A à Z, équipe d’agents IA, parcours et projets.',
  },
  commun: {
    nouvelOnglet: '(nouvel onglet)',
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
    evitement: 'Aller au contenu',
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
  projets: {
    retournerCarte: 'Retourner la carte {nom}',
    retourner: 'Retourner',
    voirEnLigne: 'Voir en ligne',
    voirLeCode: 'Voir le code',
    cartes: {
      platine: {
        domaine: 'musique',
        description:
          'Une appli de musique sans pub, pour moi et mes proches. J’importe la musique (fichiers, YouTube, playlists Spotify ou Apple Music) ; elle s’installe sur le téléphone et marche hors connexion.',
        technos: 'React, Node.js, PostgreSQL',
        alts: [
          'Platine sur ordinateur : ajouter de la musique depuis une playlist',
          'Platine sur téléphone : importer une playlist Spotify',
          'Platine sur téléphone : le lecteur et son tourne-disque',
        ],
      },
      mijote: {
        domaine: 'cuisine',
        description:
          'Je note mes recettes et je compose mes assiettes : l’appli calcule les calories et les protéines par part, à partir des tables officielles (Ciqual). Ensuite, je prévois les repas de la semaine.',
        technos: 'React, Node.js, PostgreSQL',
        alts: [
          'Mijote sur ordinateur : modifier une recette, calories et macros par part',
          'Mijote sur téléphone : composer une assiette et compter ses calories',
          'Mijote sur téléphone : le planning de la semaine',
        ],
      },
      iakit: {
        domaine: 'agents IA',
        description:
          'Ma boîte à outils pour coder avec l’IA : une équipe d’agents, des commandes et des gardiens automatiques.',
        technos: 'Claude Code, agents, skills',
        alts: ['La mascotte de Claude Code, en autocollant'],
      },
      sneakai: {
        domaine: 'vision',
        description: 'Prends une chaussure en photo : l’appli reconnaît sa marque.',
        technos: 'Reconnaissance d’image',
        alts: [
          'SneakAI, écran d’accueil',
          'SneakAI, écran d’analyse d’une photo',
          'SneakAI, historique des analyses',
        ],
      },
    },
    autres: {
      titre: 'Autres projets',
      enLigne: 'En ligne',
      code: 'Code',
      descriptions: {
        reunigo: 'Gestion de réunions',
        animedeck: 'Appli mobile pour gérer ses cartes d’animés',
        bubbleup: 'Un petit jeu où l’on éclate des bulles',
        piano: 'Une appli pour jouer du piano',
      },
    },
  },
  ia: {
    equipe: {
      titre: 'L’équipe',
      effectif: '6 agents + le chef',
      colPoste: 'Poste',
      colRole: 'Ce qu’il fait',
      capitaine: 'capitaine',
      lignes: [
        {
          poste: 'Chef de projet',
          role: 'Cadre le besoin, découpe le travail, distribue aux autres.',
        },
        { poste: 'Base de données', role: 'Dessine le schéma et crée les tables.' },
        { poste: 'Back', role: 'Écrit l’API et ses tests.' },
        { poste: 'Front', role: 'Construit les écrans à partir des maquettes.' },
        { poste: 'Design', role: 'Cherche l’inspiration et propose les styles.' },
        { poste: 'Auditeur', role: 'Relit tout : sécurité, qualité, accessibilité.' },
        { poste: 'Chercheur', role: 'Fouille le code vite, pour pas cher.' },
      ],
    },
    familles: {
      commandes: {
        nom: 'commandes',
        texte: 'Ce que je tape pour lancer un travail.',
        exemples: 'cahier des charges, squelettes, mise en ligne…',
      },
      outils: {
        nom: 'outils',
        texte: 'Ce que l’IA peut utiliser en plus.',
        exemples: 'un navigateur pour vérifier les écrans, les bases en lecture seule',
      },
      gardiens: {
        nom: 'gardiens',
        texte: 'Ils se déclenchent tout seuls, au bon moment.',
        exemples: 'notent les erreurs de l’IA, tiennent la carte du projet à jour…',
      },
    },
    regle: {
      debut: 'Les agents codent vite.',
      surligne: 'Moi, je fixe les règles, je relis et je décide.',
      note: '— la règle du jeu',
    },
    bouton: 'Voir la carte d’ia-kit',
  },
  notFound: {
    titre: 'Page introuvable',
    texte: 'Cette page n’existe pas (ou plus). Le carnet continue sur la page d’accueil.',
    retour: 'Retour à l’accueil',
  },
};

export default fr;
