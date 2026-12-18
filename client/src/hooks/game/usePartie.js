import { useCallback, useEffect, useRef, useState } from 'react';
import { estTactile } from '../../utils/ping/appareil.js';
import Moteur from '../../utils/ping/moteur.js';
import useLanguage from '../i18n/useLanguage.js';

const ETAT_INITIAL = {
  etat: 'attente',
  mode: 'echange',
  ech: 0,
  record: 0,
  pts: { vous: 0, moi: 0 },
  sert: null,
  numeroPoint: 0,
  dernier: null,
  fin: null,
};

// Fait le lien entre React et le moteur du canvas. Le moteur (utils/ping/moteur.js) vit hors des rendus :
// il est créé à l'ouverture de la fenêtre, détruit à sa fermeture, et ne rend à React que l'état
// affiché autour de la table (score, message, annonce). Au changement de langue, seuls les mots
// dessinés sur la table sont remplacés : la partie continue.
export default function usePartie(canvasRef) {
  const { t } = useLanguage();
  const moteur = useRef(null);
  const [etat, setEtat] = useState(ETAT_INITIAL);
  const textesTable = {
    servirTel: t.miniJeu.match.servirTel,
    servirOrdi: t.miniJeu.match.servirOrdi,
    pointVous: t.miniJeu.match.pointVous,
    pointMoi: t.miniJeu.match.pointMoi,
  };
  const textes = useRef(textesTable);

  useEffect(() => {
    // Texte d'aide « doigt » ou « souris » : selon l'appareil, pas selon la largeur de l'écran
    const jeu = new Moteur({
      canvas: canvasRef.current,
      format: estTactile() ? 'tel' : 'ordi',
      textes: textes.current,
      onEtat: setEtat,
    });
    moteur.current = jeu;
    // Thème clair ou sombre changé pendant la partie : le canvas relit les couleurs
    const observateur = new MutationObserver(() => jeu.relireCouleurs());
    observateur.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => {
      observateur.disconnect();
      jeu.detruire();
      moteur.current = null;
    };
  }, [canvasRef]);

  useEffect(() => {
    textes.current = textesTable;
    moteur.current?.definirTextes(textesTable);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t]);

  const changerMode = useCallback((mode) => moteur.current?.changerMode(mode), []);
  const demarrer = useCallback(() => moteur.current?.demarrer(), []);
  return { ...etat, changerMode, demarrer };
}
