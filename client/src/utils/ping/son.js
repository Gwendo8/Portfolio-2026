import { CLE_SON } from './reglages.js';

// Bruit de la balle : une vraie frappe enregistrée (public/balle.mp3, 0,45 s), jouée par Web Audio
// (départ sans délai, plusieurs « toc » peuvent se chevaucher). Votre raquette sonne 6 % plus aigu.
// Coupé par défaut : le bouton « Son » de la fenêtre l'active.
export function sonActif() {
  try {
    return localStorage.getItem(CLE_SON) === '1';
  } catch {
    return false;
  }
}
export function memoriserSon(actif) {
  try {
    localStorage.setItem(CLE_SON, actif ? '1' : '0');
  } catch {
    // Pas de stockage possible : le choix vaut pour cette visite seulement
  }
}

let audio;
let tampon;
function charger() {
  tampon ??= fetch('/balle.mp3')
    .then((r) => r.arrayBuffer())
    .then((d) => audio.decodeAudioData(d))
    .catch(() => null);
  return tampon;
}

// `forcer` : jouer même si le son est coupé (au clic qui l'active, pour l'essai)
export function toc(vous, forcer = false) {
  if (!forcer && !sonActif()) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    charger().then((donnees) => {
      if (!donnees) return;
      const source = audio.createBufferSource();
      source.buffer = donnees;
      source.playbackRate.value = vous ? 1.06 : 1;
      const volume = audio.createGain();
      volume.gain.value = 0.7;
      source.connect(volume).connect(audio.destination);
      source.start();
    });
  } catch {
    // Pas de son possible : le jeu continue en silence
  }
}

// Pour les tests : repart d'un contexte audio neuf
export function reinitialiserSon() {
  audio = undefined;
  tampon = undefined;
}
