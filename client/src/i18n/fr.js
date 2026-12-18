// Textes du site en français. Même forme que en.js (un test le vérifie).
// Espaces et traits d'union insécables écrits en séquences d'échappement (voir « \u00A0 » et « \u2011 »).
const fr = {
  meta: {
    titre: 'Gwendoline Dardari — Développeuse web et DevOps',
    description:
      'Portfolio de Gwendoline Dardari, développeuse web et DevOps. Deux faces\u00A0: le code avec mes agents IA, et le tennis de table.',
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
    langue: 'FR / EN : passer en anglais',
    theme: 'Thème',
    themeLabel: 'Changer de thème',
    evitement: 'Aller au contenu',
  },
  hero: {
    prenom: 'Gwendoline',
    nom: 'Dardari',
    situation: ['Alternante DevOps chez M‑Energies', 'En mastère au CESI'],
    accroche: 'Deux faces\u00A0: le code avec mes agents IA, et le tennis de table.',
    voirProjets: 'Voir mes projets',
    contact: 'Me contacter',
    portraitAlt: 'Portrait de Gwendoline',
    carteAlt: 'Gwendoline au service pendant un match de tennis de table',
    carteSport: 'Tennis de table',
    carteUnite: 'pts',
  },
  sections: {
    projets: {
      titre: 'Mes projets',
      chapeau:
        'Cliquez sur une photo pour la retourner : derrière, ce que fait l’appli et où la voir.',
    },
    ia: {
      titre: 'Ma spécialité IA',
      chapeau:
        'J’ai construit ia-kit, ma boîte à outils pour coder avec l’IA : une équipe d’agents, des commandes, des outils et des gardiens qui veillent tout seuls.',
    },
    parcours: {
      titre: 'Parcours',
      chapeau:
        'Mes postes, du plus récent au plus ancien. Faites défiler : la balle suit l’échange.',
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
    retournerCarte: ', retourner la carte',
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
        description: 'Prenez une chaussure en photo : l’appli reconnaît sa marque.',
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
  parcours: {
    formation: 'Formation',
    postes: {
      menergies: {
        date: 'depuis mars 2026',
        titre: 'Alternante DevOps, M‑Energies',
        missions: [
          'Des applis web complètes, de l’écran à la base : React, Node.js, SQL Server.',
          'Leur mise en ligne sur Azure (App Service, Static Web Apps, Key Vault), avec des workflows GitHub Actions.',
          'Les accès des applis avec Microsoft Entra ID : inscriptions et rôles.',
          'Des cahiers des charges, des présentations de projets.',
          'Des agents IA au quotidien : ma configuration Claude Code de travail (agents, skills, commandes, hooks, mémoire).',
        ],
      },
      saintgobain: {
        date: '2024 à 2025, 1 an',
        titre: 'Développeuse web en alternance, Saint‑Gobain PAM',
        missions: [
          'Une appli web qui recense les applications du groupe dans chaque pays.',
          'Une appli web et mobile de gestion des réunions, avec rôles et statistiques.',
          'React, Node.js, PostgreSQL',
        ],
      },
      vad: {
        date: '2024, 8 semaines',
        titre: 'Stage développeuse logiciel, VAD Concept',
        missions: [
          'Pour France Télévisions : un portail Unity (C#) pour gérer les joueurs et les questions des jeux télé.',
          'Le site pour le télécharger et lire sa documentation.',
        ],
      },
      sncf: {
        date: '2021, 7 semaines',
        titre: 'Stage technicienne informatique, SNCF',
        lieu: 'Stage de fin de 1re année de BTS',
        missions: [
          'Remasterisation des PC : installation de l’image système, configuration et mise en service des postes.',
          'Interventions sur site auprès des agents : dépannage matériel et logiciel, imprimantes, réseau.',
          'Suivi des demandes dans l’outil de tickets et mise à jour de l’inventaire du parc.',
        ],
      },
      econocom: {
        date: '2022 à 2023, 11 mois',
        titre: 'Technicienne support informatique, Econocom',
        lieu: 'En mission au Département de la Moselle',
        missions: [
          'Aide aux utilisateurs, à distance et sur site.',
          'Préparation et mise à jour des postes, suivi des tickets.',
        ],
      },
    },
    diplomes: {
      bac: {
        niveau: 'Bac',
        date: '2018 à 2020',
        titre: 'Bac STI2D, systèmes d’information et numérique',
        lieu: 'Lycée Charles Jully, Saint\u2011Avold',
      },
      bts: {
        niveau: 'Bac+2',
        date: '2020 à 2022',
        titre: 'BTS Systèmes numériques, informatique et réseaux',
        lieu: 'Lycée Charles de Foucauld, Nancy',
      },
      dut: {
        niveau: 'Bac+2',
        date: '2023 à 2024',
        titre: 'DUT Informatique, passerelle en 1 an',
        lieu: 'Université de Lorraine, Metz',
      },
      but: {
        niveau: 'Bac+3',
        date: '2024 à 2025',
        titre: 'BUT Informatique, parcours Réalisation d’applications, 3e année',
        lieu: 'Université de Lorraine, Metz, en alternance',
      },
      master: {
        niveau: 'Bac+5',
        date: '2025 à 2027',
        titre: 'Mastère Manager en architecture et applications logicielles des SI',
        lieu: 'CESI Nancy, en alternance',
      },
    },
  },
  hors: {
    photoAlt: 'Gwendoline en position d’attente pendant un match de tennis de table',
    legende: 'en position d’attente',
    tampon: ['Saison', '2026'],
    note: 'quêtes annexes',
    titre: 'Tennis de table, en compétition',
    points: 'Points',
    classement: 'Classement',
    rang: { exposant: 'e', precision: 'française' },
    club: 'Club',
    inventaire: 'Inventaire',
    types: { anime: 'animé', jeu: 'jeu' },
  },
  contact: {
    tampon: 'DISPONIBLE',
    titre: 'À vous de servir.',
    sous: 'la balle est dans votre camp',
    cdi: 'CDI dès',
    cdiDate: 'septembre 2027',
    zone: 'Grand Est et Luxembourg',
    ecrire: 'Écrivez-moi',
    copier: 'Copier l’adresse',
    copie: 'Adresse copiée',
    copieEchec: 'Copie impossible',
    autresLiens: 'Autres façons de me joindre',
    telephone: 'Téléphone',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    bulle: 'Un poste, une question ? Je réponds vite.',
  },
  miniJeu: {
    ouvrir: 'Prenez la raquette',
    titre: 'Prenez la raquette',
    son: 'Son',
    fermer: 'Fermer le jeu',
    choisir: 'Choisir le jeu',
    onglets: { echange: 'Échange', match: 'Match' },
    echange: {
      gauche: 'Échanges',
      droite: 'Record',
      debutTitre: 'Tenez l’échange',
      debutTel:
        'Glissez le doigt pour renvoyer la balle. Je renvoie toujours\u00A0; ça accélère doucement.',
      debutOrdi:
        'Bougez la souris pour renvoyer la balle. Je renvoie toujours\u00A0; ça accélère doucement.',
      bouton: 'Servir',
      rejouer: 'Rejouer',
      finTitres: ['Échauffement terminé', 'Joli bras\u00A0!', 'Vous avez votre place au club'],
      un: '{n} échange',
      plusieurs: '{n} échanges',
      point: '.',
      record: ', nouveau record.',
    },
    match: {
      gauche: 'Vous',
      droite: 'Moi',
      milieu: 'premier à 5',
      debutTitre: 'Premier à 5 points',
      debut: 'Je peux rater\u00A0: visez avec le bord de la raquette pour me faire courir.',
      bouton: 'Commencer le match',
      servirTel: 'À vous de servir\u00A0: touchez',
      servirOrdi: 'À vous de servir\u00A0: cliquez',
      pointVous: 'Point pour vous',
      pointMoi: 'Point pour moi',
      annoncePointVous: 'Point pour vous. Vous {vous}, moi {moi}.',
      annoncePointMoi: 'Point pour moi. Vous {vous}, moi {moi}.',
      gagneTitre: 'Vous m’avez battue\u00A0!',
      gagneTexte: '{vous} à {moi}. Victoires contre moi\u00A0: {n}.',
      gagneBouton: 'Rejouer',
      perduTitre: 'Je gagne {moi} à {vous}',
      perduTexte: 'Visez les coins, avec le bord de la raquette.',
      perduBouton: 'Revanche',
    },
    table:
      'Table de ping vue de dessus. Flèches gauche et droite pour bouger la raquette, Espace ou Entrée pour servir.',
  },
  chat: {
    ouvrir: 'Posez-moi une question',
    fermerChat: 'Fermer le chat',
    mot: 'Une question\u00A0?',
    titre: 'Posez-moi une question',
    sous: 'je réponds tout de suite',
    accueil: 'Bonjour\u00A0! Choisissez une question en bas, je vous réponds.',
    mention: 'Réponses écrites par moi, à l’avance.',
    ecrit: 'Gwendoline écrit…',
    listeQuestions: 'Questions à poser',
    fin: 'Vous avez fait le tour, merci\u00A0! Pour la suite, écrivez-moi.',
    ecrire: 'Écrivez-moi',
    questions: [
      {
        q: 'Trois mots pour vous décrire\u00A0?',
        r: 'Sportive, drôle, et un peu geek sur les bords 🤓',
      },
      {
        q: 'Le ping, depuis quand\u00A0?',
        r: 'J’ai commencé à 7 ans 🏓 Vers 14 ans, j’ai fait une pause de 5 ans, puis j’ai repris.',
      },
      {
        q: 'Votre animé préféré, et pourquoi\u00A0?',
        r: 'Naruto\u00A0! J’aime vraiment le passé des personnages et ce qu’il fait ressortir\u00A0: les liens entre eux, surtout l’amitié et la haine entre Naruto et Sasuke 🍥',
      },
      {
        q: 'Une chose qu’on ne devinerait pas sur vous\u00A0?',
        r: 'Je tricote super bien 🧶',
      },
      {
        q: 'Café ou thé\u00A0?',
        r: 'Ni l’un ni l’autre\u00A0: chocolat chaud. Encore une enfant 😄',
      },
      {
        q: 'Si vous n’étiez pas développeuse\u00A0?',
        r: 'Architecte d’intérieur, peut-être\u00A0! Plus jeune, c’est le métier dont je rêvais\u00A0: créer de beaux intérieurs 🏡',
      },
    ],
  },
  notFound: {
    titre: 'Page introuvable',
    texte: 'Cette page n’existe pas (ou plus). Le carnet continue sur la page d’accueil.',
    retour: 'Retour à l’accueil',
  },
};

export default fr;
