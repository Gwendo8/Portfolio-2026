# Contact

Statut : faite — validée par l'utilisatrice avec les textes EN (2026-12-17). Refonte « mélange A » de `design/variantes/contact.html` (inspirations : `design/inspirations/contact/`).

- `client/src/components/contact/ContactSection.jsx` : case de manga (tampon, titre, disponibilité, grand e-mail, boutons « Écrivez-moi » / « Copier l'adresse », petits liens) + case de droite (bulle centrée, pile de balles). `PileBalles.jsx` (affichage, `aria-hidden`), `IconeContact.jsx` (icônes). Données : `client/src/data/contact.js` (`EMAIL`, `PETITS_LIENS`) ; textes : `t.contact`.
- Hooks : `hooks/contact/useChuteBalles.js` (IntersectionObserver sur la case de droite : balles à un tiers visible, pile vidée seulement quand la case a quitté l'écran, recalcul au redimensionnement), `useCopie.js` (copie + retour 2,5 s, annoncé par une zone `role="status"`). Calcul du tas : `utils/balles.js`. Animation : `styles/contact.css` (supprimée en mouvement réduit).
- Tests : `ContactSection.test.jsx`, `useChuteBalles.test.jsx`, `balles.test.js` ; `e2e/contact.spec.js` (balles qui tombent, se vident, retombent ; copie) et `e2e/parcours.spec.js` (contact en anglais, LinkedIn nouvel onglet).
- Piège : sous 860 px la case de droite passe sous le texte, donc sur téléphone les balles tombent seulement quand on atteint cette case.

## Décisions

- **Refonte du contact** (2026-12-17, demande de l'utilisatrice : « trop basique », le look et le contenu) : ajouter la disponibilité (« CDI dès septembre 2027 ») et la zone (Grand Est et Luxembourg) ; pas de CV dans la V1 (CV à télécharger prévu dans les idées « Plus tard » du cahier des charges) ; pas de formulaire (pas de serveur, risque de spam ; idée retirée du cahier des charges le 2026-12-18) : un gros bouton « Écrivez-moi » et un bouton « Copier l'adresse ». 3 versions de la section à proposer, dans le style actuel.
