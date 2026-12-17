// Site texts in English (draft translation from fr.js, to be reviewed by Gwendoline).
const en = {
  meta: {
    titre: 'Gwendoline Dardari — Web and DevOps developer',
    description:
      'Gwendoline Dardari’s portfolio: web apps from A to Z, a team of AI agents, career and projects.',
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
    langue: 'Language: English. Switch to French',
    theme: 'Theme',
    themeLabel: 'Switch theme',
    evitement: 'Skip to content',
  },
  hero: {
    prenom: 'Gwendoline',
    nom: 'Dardari',
    situation: ['DevOps work-study student at M‑Energies', 'Master’s student at CESI'],
    accroche: 'I build web apps from A to Z, with a team of AI agents I built myself.',
    voirProjets: 'See my projects',
    contact: 'Contact me',
    portraitAlt: 'Portrait of Gwendoline',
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
    retournerCarte: 'Flip the {nom} card',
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
  notFound: {
    titre: 'Page not found',
    texte: 'This page does not exist (anymore). The notebook goes on at the home page.',
    retour: 'Back to home',
  },
};

export default en;
