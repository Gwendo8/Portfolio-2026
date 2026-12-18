// Doigt ou souris : selon l'appareil (pointeur « grossier » = écran tactile), pas selon la largeur de l'écran.
export function estTactile() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
}
