import { useRef } from 'react';
import useJeuPage from '../../hooks/game/useJeuPage.js';
import usePartie from '../../hooks/game/usePartie.js';
import useSon from '../../hooks/game/useSon.js';
import useLanguage from '../../hooks/i18n/useLanguage.js';
import { estTactile } from '../../utils/ping/appareil.js';
import { phraseEchange, remplir, titreEchange } from '../../utils/ping/textes.js';
import JeuOnglets from './JeuOnglets.jsx';
import JeuScore from './JeuScore.jsx';
import JeuTable from './JeuTable.jsx';

// La fenêtre ouverte. Montée seulement quand le jeu est ouvert : le moteur naît et meurt avec elle.
export default function JeuFenetre({ fermer }) {
  const { lang, t } = useLanguage();
  const tj = t.miniJeu;
  const canvas = useRef(null);
  const partie = usePartie(canvas);
  const son = useSon();
  useJeuPage(fermer);

  const { mode, etat, fin } = partie;
  const echange = mode === 'echange';

  // Message par-dessus la table : début (avant la partie) ou fin
  let message = null;
  if (etat === 'attente') {
    message = echange
      ? {
          titre: tj.echange.debutTitre,
          texte: estTactile() ? tj.echange.debutTel : tj.echange.debutOrdi,
          bouton: tj.echange.bouton,
        }
      : { titre: tj.match.debutTitre, texte: tj.match.debut, bouton: tj.match.bouton };
  } else if (etat === 'fin' && fin) {
    if (fin.type === 'echange')
      message = {
        titre: titreEchange(tj.echange, fin.n),
        texte: phraseEchange(tj.echange, lang, fin.n, fin.record),
        bouton: tj.echange.rejouer,
      };
    else if (fin.type === 'gagne')
      message = {
        titre: tj.match.gagneTitre,
        texte: remplir(tj.match.gagneTexte, { vous: fin.vous, moi: fin.moi, n: fin.victoires }),
        bouton: tj.match.gagneBouton,
      };
    else
      message = {
        titre: remplir(tj.match.perduTitre, { vous: fin.vous, moi: fin.moi }),
        texte: tj.match.perduTexte,
        bouton: tj.match.perduBouton,
      };
  }

  // Annonce pour lecteur d'écran : seulement les points du match et les fins de partie
  let annonce = '';
  if (etat === 'pause' || (etat === 'fin' && fin && fin.type !== 'echange')) {
    const valeurs = { vous: partie.pts.vous, moi: partie.pts.moi };
    if (partie.dernier)
      annonce = remplir(
        partie.dernier === 'vous' ? tj.match.annoncePointVous : tj.match.annoncePointMoi,
        valeurs,
      );
  }
  if (etat === 'fin' && message) annonce = `${annonce} ${message.titre}. ${message.texte}`.trim();

  const gauche = echange
    ? { libelle: tj.echange.gauche, valeur: partie.ech }
    : { libelle: tj.match.gauche, valeur: partie.pts.vous };
  const droite = echange
    ? { libelle: tj.echange.droite, valeur: partie.record }
    : { libelle: tj.match.droite, valeur: partie.pts.moi };
  const sert = partie.sert === 'vous' ? 'gauche' : partie.sert === 'moi' ? 'droite' : null;

  return (
    <>
      <div className="jeu-voile" aria-hidden="true" />
      <div role="dialog" aria-modal="true" aria-labelledby="jeu-titre" className="jeu-fenetre">
        <div className="jeu-haut">
          <h2 id="jeu-titre">{tj.titre}</h2>
          <button type="button" className="jeu-son" aria-pressed={son.actif} onClick={son.basculer}>
            {tj.son}
          </button>
          <button
            type="button"
            className="jeu-fermer"
            aria-label={tj.fermer}
            onClick={() => fermer({ rendreFocus: true })}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <JeuOnglets
          label={tj.choisir}
          onglets={tj.onglets}
          actif={mode}
          onChoisir={partie.changerMode}
        />
        <div
          id="jeu-panneau"
          role="tabpanel"
          aria-labelledby={`jeu-onglet-${mode}`}
          className="jeu-panneau"
        >
          <JeuScore
            gauche={gauche}
            droite={droite}
            milieu={echange ? '' : tj.match.milieu}
            sert={sert}
          />
          <JeuTable
            canvasRef={canvas}
            nom={tj.table}
            message={message}
            finDePartie={etat === 'fin'}
            onBouton={partie.demarrer}
          />
        </div>
        <p className="sr-only" aria-live="polite">
          {annonce}
        </p>
      </div>
    </>
  );
}
