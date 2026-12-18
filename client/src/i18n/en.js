// Site texts in English (draft translation from fr.js, to be reviewed by Gwendoline).
const en = {
  meta: {
    titre: 'Gwendoline Dardari — Web and DevOps developer',
    description:
      'Portfolio of Gwendoline Dardari, web and DevOps developer. Two sides: coding with my AI agents, and table tennis.',
  },
  commun: {
    nouvelOnglet: '(opens in a new tab)',
  },
  header: {
    signature: 'Gwendoline D.',
    menuLabel: 'Sections',
    menu: {
      projets: 'Projects',
      ia: 'AI specialty',
      parcours: 'Career',
      hors: 'Beyond code',
      contact: 'Contact',
    },
    langue: 'FR / EN: switch to French',
    theme: 'Theme',
    themeLabel: 'Switch theme',
    evitement: 'Skip to content',
  },
  hero: {
    prenom: 'Gwendoline',
    nom: 'Dardari',
    situation: ['DevOps work-study student at M‑Energies', 'Master’s student at CESI'],
    accroche: 'Two sides: coding with my AI agents, and table tennis.',
    voirProjets: 'See my projects',
    contact: 'Contact me',
    portraitAlt: 'Portrait of Gwendoline',
    carteAlt: 'Gwendoline serving during a table tennis match',
    carteSport: 'Table tennis',
    carteUnite: 'pts',
  },
  sections: {
    projets: {
      titre: 'My projects',
      chapeau: 'Click a photo to flip it: on the back, what the app does and where to see it.',
    },
    ia: {
      titre: 'My AI specialty',
      chapeau:
        'I built ia-kit, my toolbox for coding with AI: a team of agents, commands, tools and guards that run automatically.',
    },
    parcours: {
      titre: 'Career',
      chapeau: 'My jobs, from the most recent to the oldest. Scroll: the ball follows the rally.',
    },
    hors: {
      titre: 'Beyond code',
      chapeau: 'Table tennis, in competition. And anime, and video games.',
    },
    contact: {
      titre: 'Contact',
      chapeau: 'The easiest way: an email.',
    },
  },
  projets: {
    retournerCarte: ', flip the card',
    retourner: 'Flip back',
    voirEnLigne: 'See it online',
    voirLeCode: 'See the code',
    cartes: {
      platine: {
        domaine: 'music',
        description:
          'An ad-free music app, for me and the people close to me. I import music (files, YouTube, Spotify or Apple Music playlists); it installs on the phone and works offline.',
        technos: 'React, Node.js, PostgreSQL',
        alts: [
          'Platine on desktop: adding music from a playlist',
          'Platine on a phone: importing a Spotify playlist',
          'Platine on a phone: the player and its turntable',
        ],
      },
      mijote: {
        domaine: 'cooking',
        description:
          'I write down my recipes and put my plates together: the app works out calories and protein per serving, from the official tables (Ciqual). Then I plan the week’s meals.',
        technos: 'React, Node.js, PostgreSQL',
        alts: [
          'Mijote on desktop: editing a recipe, calories and macros per serving',
          'Mijote on a phone: building a plate and counting its calories',
          'Mijote on a phone: the weekly planner',
        ],
      },
      iakit: {
        domaine: 'AI agents',
        description:
          'My toolbox for coding with AI: a team of agents, commands and automatic guards.',
        technos: 'Claude Code, agents, skills',
        alts: ['The Claude Code mascot, as a sticker'],
      },
      sneakai: {
        domaine: 'vision',
        description: 'Take a photo of a shoe: the app recognises its brand.',
        technos: 'Image recognition',
        alts: [
          'SneakAI, home screen',
          'SneakAI, photo analysis screen',
          'SneakAI, analysis history',
        ],
      },
    },
    autres: {
      titre: 'Other projects',
      enLigne: 'Online',
      code: 'Code',
      descriptions: {
        reunigo: 'Meeting management',
        animedeck: 'Mobile app to manage your anime cards',
        bubbleup: 'A little game where you pop bubbles',
        piano: 'An app to play the piano',
      },
    },
  },
  ia: {
    equipe: {
      titre: 'The team',
      effectif: '6 agents + the lead',
      colPoste: 'Role',
      colRole: 'What it does',
      capitaine: 'captain',
      lignes: [
        {
          poste: 'Project lead',
          role: 'Frames the need, splits up the work, hands it out to the others.',
        },
        { poste: 'Database', role: 'Draws the schema and creates the tables.' },
        { poste: 'Back', role: 'Writes the API and its tests.' },
        { poste: 'Front', role: 'Builds the screens from the mockups.' },
        { poste: 'Design', role: 'Looks for inspiration and proposes styles.' },
        { poste: 'Auditor', role: 'Reviews everything: security, quality, accessibility.' },
        { poste: 'Researcher', role: 'Searches the code fast, and cheaply.' },
      ],
    },
    familles: {
      commandes: {
        nom: 'commands',
        texte: 'What I type to start a job.',
        exemples: 'requirements document, project skeletons, going live…',
      },
      outils: {
        nom: 'tools',
        texte: 'What the AI can use on top.',
        exemples: 'a browser to check the screens, read-only databases',
      },
      gardiens: {
        nom: 'guards',
        texte: 'They trigger on their own, at the right moment.',
        exemples: 'note the AI’s mistakes, keep the project map up to date…',
      },
    },
    regle: {
      debut: 'Agents code fast.',
      surligne: 'I set the rules, I review and I decide.',
      note: '— the rules of the game',
    },
    bouton: 'See the ia-kit map',
  },
  parcours: {
    formation: 'Education',
    postes: {
      menergies: {
        date: 'since March 2026',
        titre: 'DevOps work-study student, M‑Energies',
        missions: [
          'Complete web apps, from the screen to the database: React, Node.js, SQL Server.',
          'Putting them online on Azure (App Service, Static Web Apps, Key Vault), with GitHub Actions workflows.',
          'App access with Microsoft Entra ID: registrations and roles.',
          'Requirements documents and project presentations.',
          'AI agents every day: my own Claude Code setup for work (agents, skills, commands, hooks, memory).',
        ],
      },
      saintgobain: {
        date: '2024 to 2025, 1 year',
        titre: 'Web developer, work-study, Saint‑Gobain PAM',
        missions: [
          'A web app that lists the group’s applications in each country.',
          'A web and mobile app to manage meetings, with roles and statistics.',
          'React, Node.js, PostgreSQL',
        ],
      },
      vad: {
        date: '2024, 8 weeks',
        titre: 'Software developer intern, VAD Concept',
        missions: [
          'For France Télévisions: a Unity (C#) portal to manage the players and the questions of TV game shows.',
          'The website to download it and read its documentation.',
        ],
      },
      sncf: {
        date: '2021, 7 weeks',
        titre: 'IT technician intern, SNCF',
        lieu: 'Internship at the end of the first year of the BTS',
        missions: [
          'Re-imaging PCs: installing the system image, configuring and deploying workstations.',
          'On-site support for staff: hardware and software troubleshooting, printers, network.',
          'Tracking requests in the ticketing tool and keeping the IT inventory up to date.',
        ],
      },
      econocom: {
        date: '2022 to 2023, 11 months',
        titre: 'IT support technician, Econocom',
        lieu: 'On assignment at the Moselle Departmental Council',
        missions: [
          'Helping users, remotely and on site.',
          'Setting up and updating computers, following tickets.',
        ],
      },
    },
    diplomes: {
      bac: {
        niveau: 'Bac',
        date: '2018 to 2020',
        titre: 'Bac STI2D, information systems and digital technology',
        lieu: 'Lycée Charles Jully, Saint\u2011Avold',
      },
      bts: {
        niveau: 'Bac+2',
        date: '2020 to 2022',
        titre: 'BTS Digital Systems, computing and networks',
        lieu: 'Lycée Charles de Foucauld, Nancy',
      },
      dut: {
        niveau: 'Bac+2',
        date: '2023 to 2024',
        titre: 'DUT Computer Science, 1-year fast track',
        lieu: 'Université de Lorraine, Metz',
      },
      but: {
        niveau: 'Bac+3',
        date: '2024 to 2025',
        titre: 'BUT Computer Science, Application Development track, 3rd year',
        lieu: 'Université de Lorraine, Metz, work-study',
      },
      master: {
        niveau: 'Bac+5',
        date: '2025 to 2027',
        titre: 'Master’s in software architecture and information systems management',
        lieu: 'CESI Nancy, work-study',
      },
    },
  },
  hors: {
    photoAlt: 'Gwendoline in the ready position during a table tennis match',
    legende: 'ready position',
    tampon: ['Season', '2026'],
    note: 'side quests',
    titre: 'Table tennis, in competition',
    points: 'Points',
    classement: 'Ranking',
    rang: { exposant: 'th', precision: 'in France' },
    club: 'Club',
    inventaire: 'Inventory',
    types: { anime: 'anime', jeu: 'game' },
  },
  contact: {
    tampon: 'AVAILABLE',
    titre: 'Your serve.',
    sous: 'the ball’s in your court',
    cdi: 'Permanent role from',
    cdiDate: 'September 2027',
    zone: 'Grand Est and Luxembourg',
    ecrire: 'Write to me',
    copier: 'Copy address',
    copie: 'Address copied',
    copieEchec: 'Could not copy',
    autresLiens: 'Other ways to reach me',
    telephone: 'Phone',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    bulle: 'A job, a question? I reply fast.',
  },
  miniJeu: {
    ouvrir: 'Grab a paddle',
    titre: 'Grab a paddle',
    son: 'Sound',
    fermer: 'Close the game',
    choisir: 'Choose a game',
    onglets: { echange: 'Rally', match: 'Match' },
    echange: {
      gauche: 'Hits',
      droite: 'Best',
      debutTitre: 'Keep the rally going',
      debutTel:
        'Slide your finger to return the ball. I always send it back, and it slowly speeds up.',
      debutOrdi:
        'Move your mouse to return the ball. I always send it back, and it slowly speeds up.',
      bouton: 'Serve',
      rejouer: 'Play again',
      finTitres: ['Warm-up over', 'Nice touch!', 'You’ve earned a spot at the club'],
      un: '{n} hit',
      plusieurs: '{n} hits',
      point: '.',
      record: ', new best.',
    },
    match: {
      gauche: 'You',
      droite: 'Me',
      milieu: 'first to 5',
      debutTitre: 'First to 5 points',
      debut: 'I can miss: hit with the edge of your paddle to make me run.',
      bouton: 'Start the match',
      servirTel: 'Your serve: tap',
      servirOrdi: 'Your serve: click',
      pointVous: 'Your point',
      pointMoi: 'My point',
      annoncePointVous: 'Your point. You {vous}, me {moi}.',
      annoncePointMoi: 'My point. You {vous}, me {moi}.',
      gagneTitre: 'You beat me!',
      gagneTexte: '{vous}–{moi}. Wins against me: {n}.',
      gagneBouton: 'Play again',
      perduTitre: 'I win {moi}–{vous}',
      perduTexte: 'Aim for the corners, with the edge of your paddle.',
      perduBouton: 'Rematch',
    },
    table:
      'Table tennis table seen from above. Left and right arrows move your paddle; Space or Enter to serve.',
  },
  chat: {
    ouvrir: 'Ask me a question',
    fermerChat: 'Close chat',
    mot: 'A question?',
    titre: 'Ask me a question',
    sous: 'I answer right away',
    accueil: 'Hi! Pick a question below and I’ll answer.',
    mention: 'Answers written by me, in advance.',
    ecrit: 'Gwendoline is typing…',
    listeQuestions: 'Questions you can ask',
    fin: 'That’s all my answers, thanks! For anything else, write to me.',
    ecrire: 'Write to me',
    questions: [
      {
        q: 'Three words to describe you?',
        r: 'Sporty, funny, and a bit of a geek 🤓',
      },
      {
        q: 'Table tennis, since when?',
        r: 'I started at 7 🏓 Around 14, I took a 5-year break, then came back to it.',
      },
      {
        q: 'Favourite anime, and why?',
        r: 'Naruto! I really love the characters’ pasts and what they bring out: the bonds between them, especially the friendship and hatred between Naruto and Sasuke 🍥',
      },
      {
        q: 'Something people wouldn’t guess about you?',
        r: 'I’m really good at knitting 🧶',
      },
      {
        q: 'Coffee or tea?',
        r: 'Neither: hot chocolate. Still a kid at heart 😄',
      },
      {
        q: 'If you weren’t a developer?',
        r: 'An interior designer, maybe! When I was younger, that was my dream job: creating beautiful interiors 🏡',
      },
    ],
  },
  notFound: {
    titre: 'Page not found',
    texte: 'This page does not exist (anymore). The notebook goes on at the home page.',
    retour: 'Back to home',
  },
};

export default en;
