import { lireCouleurs } from './couleurs.js';
import { dessiner } from './dessin.js';
import { borne, cibleService, cibleVous, erreurRetour, hasard, predire } from './ia.js';
import {
  ecrireRecordEchange,
  ecrireVictoires,
  lireRecordEchange,
  lireVictoires,
} from './records.js';
import {
  DT_MAX,
  PAUSE_POINT,
  POINTS_MATCH,
  SERVICE_AUTO,
  SERVICES_PAR_SERVEUR,
  VITESSE,
} from './reglages.js';
import { toc } from './son.js';

// Le moteur du jeu : une table, deux modes (« echange » sans fin, « match » en 5 points).
// JavaScript pur, hors de React : la boucle `requestAnimationFrame` dessine à chaque image sans jamais
// provoquer de rendu React. Il ne prévient React (`onEtat`) que quand ce qui s'affiche autour de la
// table change : score, état (attente, jeu, service, pause, fin), annonce. Aucun texte ne sort d'ici,
// seulement des états : React les met dans la langue courante. Les règles (vitesses, renvois, IA,
// service alterné) sont celles du prototype design/variantes/mini-jeu-onglets.html, validées en jouant.
export default class Moteur {
  constructor({ canvas, format = 'ordi', textes, onEtat, jouerSon = toc }) {
    Object.assign(this, { canvas, format, textes, onEtat, jouerSon });
    this.ctx = canvas.getContext('2d');
    this.C = lireCouleurs();
    this.mode = 'echange';
    this.etat = 'attente';
    this.dir = 0;
    this.W = 300;
    this.H = 300;
    this.numeroPoint = 0;
    this.dernier = null;
    this.fin = null;
    this.record = lireRecordEchange();
    this.victoires = lireVictoires();
    this.derniereEmission = '';
    this.detruit = false;

    this.ecouteurs = [];
    this.ecouter(canvas, 'pointermove', (e) => this.suivre(e));
    this.ecouter(canvas, 'pointerdown', (e) => {
      this.suivre(e);
      this.action();
    });
    // Clavier : flèches pour bouger, Espace ou Entrée pour servir
    this.ecouter(canvas, 'keydown', (e) => {
      if (e.key === 'ArrowLeft') this.dir = -1;
      else if (e.key === 'ArrowRight') this.dir = 1;
      else if (e.key === ' ' || e.key === 'Enter') {
        if (this.etat === 'attente' || this.etat === 'fin') this.demarrer();
        else this.action();
      } else return;
      e.preventDefault();
    });
    this.ecouter(canvas, 'keyup', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') this.dir = 0;
    });

    if (typeof ResizeObserver !== 'undefined') {
      this.observateur = new ResizeObserver(() => this.redimensionner());
      this.observateur.observe(canvas);
    }
    // La police du texte dessiné sur la table n'est chargée par le navigateur que si elle est demandée
    document.fonts?.load?.('700 24px Caveat');
    this.redimensionner();
    this.changerMode('echange');
    this.demarrerBoucle();
  }

  ecouter(cible, evenement, fonction) {
    cible.addEventListener(evenement, fonction);
    this.ecouteurs.push(() => cible.removeEventListener(evenement, fonction));
  }

  detruire() {
    this.detruit = true;
    cancelAnimationFrame(this.image);
    this.observateur?.disconnect();
    this.ecouteurs.forEach((retirer) => retirer());
  }

  definirTextes(textes) {
    this.textes = textes;
  }
  relireCouleurs() {
    this.C = lireCouleurs();
  }

  suivre(e) {
    this.px = e.clientX - this.canvas.getBoundingClientRect().left;
  }

  // ----- boucle -----
  demarrerBoucle() {
    let avant = performance.now();
    const boucle = (t) => {
      if (this.detruit) return;
      // Onglet du navigateur caché : la partie se fige et reprend là où la balle était
      const dt = document.hidden ? 0 : Math.min(DT_MAX, (t - avant) / 1000);
      avant = t;
      this.avancer(dt);
      dessiner(this.ctx, this, this.C);
      this.image = requestAnimationFrame(boucle);
    };
    this.image = requestAnimationFrame(boucle);
  }

  // ----- mesures de la table (refaites à chaque changement de taille) -----
  redimensionner() {
    const r = this.canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const dpr = window.devicePixelRatio || 1;
    this.W = r.width;
    this.H = r.height;
    this.canvas.width = Math.round(r.width * dpr);
    this.canvas.height = Math.round(r.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (this.etat === 'attente' || this.etat === 'fin') this.placer();
  }
  placer() {
    const { W, H } = this;
    this.marge = 12;
    this.r = borne(W * 0.075, 16, 28);
    this.br = borne(W * 0.02, 5, 8);
    this.yVous = H - this.marge - 24;
    this.yElle = this.marge + 24;
    this.px ??= W / 2;
    this.ox = W / 2;
    this.b = { x: W / 2, y: this.yElle + this.r, vx: 0, vy: 0 };
  }

  // ----- ce que React affiche autour de la table -----
  emettre() {
    const sert =
      this.mode === 'match' && this.etat !== 'attente' && this.etat !== 'fin' ? this.serveur : null;
    const etat = {
      etat: this.etat,
      mode: this.mode,
      ech: this.ech,
      record: this.record,
      pts: { ...this.pts },
      sert,
      numeroPoint: this.numeroPoint,
      dernier: this.dernier,
      fin: this.fin,
    };
    const cle = JSON.stringify(etat);
    if (cle === this.derniereEmission) return;
    this.derniereEmission = cle;
    this.canvas.dataset.etat = this.etat;
    this.onEtat?.(etat);
  }

  // Changer d'onglet remet la table à zéro dans le nouveau mode
  changerMode(mode) {
    this.mode = mode;
    this.reinitialiser();
    this.etat = 'attente';
    this.placer();
    this.emettre();
  }
  reinitialiser() {
    this.ech = 0;
    this.pts = { vous: 0, moi: 0 };
    this.numeroPoint = 0;
    this.dernier = null;
    this.fin = null;
    this.services = 0;
    this.serveur = 'moi';
  }

  demarrer() {
    this.reinitialiser();
    this.placer();
    this.canvas.focus({ preventScroll: true });
    this.nouveauPoint();
  }
  nouveauPoint() {
    // Départ assez vif (pas de long moment lent), puis la balle accélère doucement
    this.v = this.H * VITESSE.depart;
    this.ox = this.W / 2;
    this.cibleElle = this.W / 2;
    if (this.mode === 'echange') this.ech = 0;
    this.dernier = null;
    if (this.serveur === 'moi') {
      this.etat = 'jeu';
      this.envoyer(this.ox, this.yElle, this.viseVous(), this.yVous);
      this.jouerSon(false);
    } else {
      this.etat = 'service';
      this.attente = 0;
    }
    this.emettre();
  }
  // Toucher, clic ou Espace : sert quand c'est à vous
  action() {
    if (this.etat !== 'service') return;
    this.etat = 'jeu';
    this.envoyer(this.px, this.yVous - this.br, cibleService(this), this.yElle);
    this.jouerSon(true);
    this.preparerRetour(0);
    this.emettre();
  }

  // ----- trajectoires -----
  envoyer(x0, y0, x1, y1) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const l = Math.hypot(dx, dy);
    Object.assign(this.b, {
      x: x0,
      y: y0,
      vx: (dx / l) * this.v,
      vy: (dy / l) * this.v,
      rateVous: false,
      rateElle: false,
    });
  }
  viseVous() {
    return cibleVous(this);
  }
  preparerRetour(bord) {
    if (this.mode !== 'match') return;
    const erreur = erreurRetour({ r: this.r, v: this.v, H: this.H, bord });
    this.cibleElle = predire(this) + hasard(-erreur, erreur);
  }

  point(gagnant) {
    this.pts[gagnant]++;
    this.services++;
    if (this.services % SERVICES_PAR_SERVEUR === 0)
      this.serveur = this.serveur === 'moi' ? 'vous' : 'moi';
    this.dernier = gagnant;
    this.numeroPoint++;
    if (this.pts.vous === POINTS_MATCH || this.pts.moi === POINTS_MATCH) {
      this.finirMatch();
      return;
    }
    this.etat = 'pause';
    this.attente = 0;
    this.emettre();
  }
  finirMatch() {
    this.etat = 'fin';
    const { vous, moi } = this.pts;
    if (vous > moi) {
      this.victoires++;
      ecrireVictoires(this.victoires);
      this.fin = { type: 'gagne', vous, moi, victoires: this.victoires };
    } else this.fin = { type: 'perdu', vous, moi };
    this.emettre();
  }
  finirEchange() {
    this.etat = 'fin';
    const n = this.ech;
    const nouveau = n > this.record && n > 0;
    if (n > this.record) {
      this.record = n;
      ecrireRecordEchange(n);
    }
    this.fin = { type: 'echange', n, record: nouveau };
    this.emettre();
  }

  // ----- une image du jeu -----
  avancer(dt) {
    if (this.etat === 'attente' || this.etat === 'fin') return;
    const { W, H, marge: m, b, r, br } = this;
    if (this.dir) this.px = (this.px ?? W / 2) + this.dir * W * 1.3 * dt;
    this.px = borne(this.px, m + r * 0.5, W - m - r * 0.5);

    if (this.etat === 'pause') {
      this.attente += dt;
      if (this.attente > PAUSE_POINT) this.nouveauPoint();
      return;
    }
    if (this.etat === 'service') {
      // La balle attend sur votre raquette ; service tout seul après 2,5 s
      b.x = this.px;
      b.y = this.yVous - r - br;
      this.attente += dt;
      if (this.attente > SERVICE_AUTO) this.action();
      return;
    }

    // Ma raquette : à l'échange je suis la balle ; au match je cours vers où je crois qu'elle arrive, à vitesse limitée
    if (this.mode === 'echange') {
      const cible = b.vy < 0 ? b.x : W / 2;
      this.ox += (cible - this.ox) * Math.min(1, dt * 7);
    } else {
      const cible = b.vy < 0 ? this.cibleElle : W / 2;
      const d = cible - this.ox;
      this.ox += Math.sign(d) * Math.min(Math.abs(d), W * 0.85 * dt);
    }

    b.x += b.vx * dt;
    b.y += b.vy * dt;
    if (b.x < m + br || b.x > W - m - br) {
      b.vx = -b.vx;
      b.x = borne(b.x, m + br, W - m - br);
    }

    // Votre frappe : l'endroit où la balle touche la raquette donne la direction
    if (b.vy > 0 && !b.rateVous && b.y >= this.yVous - br) {
      const ecart = b.x - this.px;
      if (Math.abs(ecart) <= r + br) {
        if (this.mode === 'echange') this.ech++;
        this.v = Math.min(this.v * VITESSE.hausse, H * VITESSE.max);
        const vise = borne(b.x + (ecart / r) * W * 0.42 + hasard(-15, 15), m + 20, W - m - 20);
        this.envoyer(b.x, this.yVous - br, vise, this.yElle);
        this.preparerRetour(Math.abs(ecart) / r);
        this.jouerSon(true);
      } else b.rateVous = true;
    }
    // Mon renvoi
    if (b.vy < 0 && !b.rateElle && b.y <= this.yElle + br) {
      if (this.mode === 'echange' || Math.abs(b.x - this.ox) <= r + br) {
        if (this.mode === 'match') this.v = Math.min(this.v * VITESSE.hausse, H * VITESSE.max);
        this.envoyer(b.x, this.yElle + br, this.viseVous(), this.yVous);
        this.jouerSon(false);
      } else b.rateElle = true;
    }
    if (b.y > H + 20) {
      if (this.mode === 'echange') this.finirEchange();
      else this.point('moi');
    } else if (b.y < -20) this.point('vous');
    this.emettre();
  }
}
