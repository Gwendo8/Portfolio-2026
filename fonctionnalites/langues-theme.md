# Langues FR / EN et thème

Statut : faite (bloc 1) — textes EN validés par l'utilisatrice (2026-12-17).

- `client/src/i18n/fr.js`, `en.js` : tous les textes, même forme (un test compare les clés) ; `langues.js` (liste des langues), `LanguageProvider.jsx` + `LanguageContext.js` (fournisseur), `hooks/i18n/useLanguage.js` → `{ lang, setLang, t }`.
- `client/src/hooks/theme/useTheme.js` ; `client/src/utils/preferences.js` (langue et thème initiaux, lecture protégée du `localStorage`).
- `client/src/components/layout/` : `Header.jsx`, `LanguageToggle.jsx`, `ThemeToggle.jsx`, `outil.js` (apparence des boutons d'outil), `Layout.jsx`.
- Fondations : `client/src/index.css` (variables de DESIGN.md, `@theme inline`, polices `@fontsource`, carreaux, classes `.btn`, `.trame`, `.vitesse`, `.bulle`, `.scotch-photo`) ; `client/src/components/ui/` : `Button` (option `externe`), `Section`, `Case`, `LienExterne` (nouvel onglet, `rel="noopener noreferrer"`, mention masquée `t.commun.nouvelOnglet` pour les lecteurs d'écran).
- Anti-flash : script en tête de `client/index.html` (applique le thème mémorisé).
- Comment ajouter les textes d'une section : une entrée par section dans `fr.js` et `en.js` (même clés), lue par `t.<section>`.

## Décisions

- **FR + EN dès la V1** (2026-12-16) : candidatures possibles au Luxembourg.
- **Langue et thème** (2026-12-17, réponses de l'utilisatrice) : français par défaut même si le navigateur est en anglais ; clair par défaut sans suivre l'appareil ; choix mémorisé (`localStorage`) seulement quand la personne clique ; `?theme=dark` dans l'adresse pour les captures et les tests (non mémorisé). Pas de bibliothèque d'i18n : un contexte React et deux fichiers de textes. Alternance en anglais : « work-study student » (pas « apprentice »).
