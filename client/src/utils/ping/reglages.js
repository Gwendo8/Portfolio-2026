// Réglages du jeu, validés en jouant par l'utilisatrice (fiche mini-jeu.md : « Vitesse »).
// Vitesse de la balle, en hauteurs de table par seconde : départ, hausse à chaque frappe, plafond.
export const VITESSE = { depart: 0.8, hausse: 1.015, max: 1.25 };

export const POINTS_MATCH = 5; // premier à 5 points
export const SERVICE_AUTO = 2.5; // secondes avant que le service parte tout seul
export const PAUSE_POINT = 1; // secondes entre deux points du match
export const DT_MAX = 0.033; // pas de temps plafonné (DESIGN.md : 33 ms)
export const SERVICES_PAR_SERVEUR = 2; // le service change tous les 2 points

export const CLE_ECHANGE = 'mini-jeu-echange';
export const CLE_VICTOIRES = 'mini-jeu-victoires';
export const CLE_SON = 'mini-jeu-son';
