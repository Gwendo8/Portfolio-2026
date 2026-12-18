import { VITESSE } from './reglages.js';

export const borne = (v, a, b) => Math.max(a, Math.min(b, v));
export const hasard = (a, b) => a + Math.random() * (b - a);

// Où j'envoie la balle chez vous.
export function cibleVous({ mode, W, marge, ech, px }) {
  if (mode === 'echange') {
    // Au début vers le milieu, puis de plus en plus large
    const ecart = Math.min(W / 2 - marge - 24, W * (0.08 + 0.018 * ech));
    return W / 2 + hasard(-ecart, ecart);
  }
  // Au match, je vise plutôt loin de votre raquette
  if (Math.random() < 0.35) return hasard(marge + 24, W - marge - 24);
  return px < W / 2 ? hasard(W * 0.55, W - marge - 24) : hasard(marge + 24, W * 0.45);
}

// Où la balle arrivera de mon côté, rebonds sur les bords compris.
export function predire({ b, marge, br, W, yElle }) {
  const t = (yElle - b.y) / b.vy;
  const bas = marge + br;
  const L = W - marge - br - bas;
  let u = (b.x + b.vx * t - bas) % (2 * L);
  if (u < 0) u += 2 * L;
  return bas + (u <= L ? u : 2 * L - u);
}

// Au match, je me trompe un peu, et plus encore quand ça va vite ou que vous frappez du bord.
export function erreurRetour({ r, v, H, bord }) {
  const vite = v / H - VITESSE.depart;
  return r * (0.5 + 2 * vite) * (bord > 0.6 ? 1.8 : 1);
}

// Où part votre service : de l'autre côté de la table par rapport à votre raquette.
export function cibleService({ px, W, marge }) {
  return px < W / 2 ? hasard(W * 0.55, W - marge - 30) : hasard(marge + 30, W * 0.45);
}
