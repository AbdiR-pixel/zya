# CLAUDE.md — contexte du projet (lu automatiquement par Claude Code)

## Le projet
App mobile de révision (nom de travail : Revision App / ASH). Faite pour la copine de l'auteur : réviser ses cours de façon ludique, sans ennui, et rester motivée. Utilisateur principal : une étudiante. Pays de l'auteur : Djibouti (langue de l'UI : français).

## Stack (ne pas en changer sans demander)
- Expo SDK 58, React Native 0.88.1, React 19.3.0, TypeScript strict, expo-router, expo-sqlite (hors ligne, SQLite = source de vérité).
- Animations : react-native-reanimated 4.7.1 + react-native-worklets 0.13.0 (plugin babel `react-native-worklets/plugin`) + SVG, en TypeScript. Motion/GSAP/anime.js ne marchent pas en React Native.
- Fichiers : expo-file-system 58 = API classe `File`/`Paths` (pas `readAsStringAsync`).
- Architecture : UI → hooks → services → repositories → SQLite. Règles métier = fonctions pures testables (jest). Migrations via `PRAGMA user_version`. Révision en boxes Leitner 0–3.
- Alias `@/*` → `src/*`.
- Compte FACULTATIF : l'app marche entièrement hors ligne sans lui. Better Auth (e-mail + mot de passe, Google si configuré) via `src/features/account` ; sans `EXPO_PUBLIC_API_URL`, aucun appel réseau.
- Backend : `server/` (Express 5 + TS via tsx, Better Auth, `node:sqlite`, Claude pour l'IA). Voir `server/README.md`. Ses tests : `cd server && npm test`.
- IA : cartes et explications par le serveur, avec repli systématique sur le générateur local. Toute carte IA est relue avant enregistrement.

## Règles de travail
- Suivre le skill `minimal-mobile-frontend` (tokens, motion, accessibilité) pour tout le frontend.
- Code simple, aucune bibliothèque non demandée. Les seules ajouts autorisés : composants suiss/ui (MIT) et leurs dépendances, polices Outfit + Inter + Caveat, icônes (voir V1-PLAN).
- Après chaque étape : `npx tsc --noEmit` et `npx jest` doivent passer.
- Pas de faux avis, pas d'affirmations non prouvées, vérifier les licences (images, polices, icônes, code copié).
- Les pages légales (confidentialité, CGU, cookies, remboursement, suppression de compte) vivent sur le **site vitrine**, pas dans l'app. L'app n'a que des **liens** (onboarding, réglages) et une case de consentement.

## Marque
ASH « Sel & Basalte » : logo (deux blocs emboîtés + fenêtre ronde), sel `#F4F1EA` / basalte `#16140F`, lagon `#19C2AE` pour l'action principale (texte encre dessus), 7 couleurs d'humeur pour le sens. Bricolage Grotesque + Figtree. Bloub = le logo vivant, 16 humeurs (`bloub-moods.ts`). Livre de marque : `docs/brand.md` (et le système en ligne « ASH Brand System »), direction : `docs/design/direction.md`, kit : `assets/brand/kit/`.

## Design (résumé)
Surface calme (sel et basalte), moments vifs (humeurs). Une seule couleur d'action par écran (lagon). Coins continus = 1/6 du côté ; motif d'emboîtement sur une ou deux cartes par écran. Ressorts au format Apple (`constants/motion.ts`) : sans rebond par défaut, rebond seulement après un geste ou une fête. Matières en verre (`Glass`), pleines si « réduire la transparence ». Contraste vérifié par les tests (versions `...Strong` pour le texte), cibles 48 px, texte jusqu'à ×1,6, mouvement réduit = fondus. Formulaires utilisables au clavier, labels d'accessibilité partout, zones sûres.

## Pièges déjà rencontrés
- tsconfig TS 6 : pas de `baseUrl`, `paths` relatif, `"types": ["jest"]` + `@types/jest`.
- `react-dom` doit rester épinglé sur la même version que `react`, 19.3.0 (sinon ERESOLVE).
- Montée de SDK : si npm signale ERESOLVE sur `@expo/ui`, régénérer `package-lock.json` et `node_modules` plutôt que d'utiliser `--force`. `expo install --fix` n'aligne pas forcément jest et les `@types/*` : vérifier avec `expo install --check`.
- expo-router 58 : la barre d'onglets personnalisée reçoit `navigateToTab(route.key)`, plus `navigation`.
- app.json depuis le SDK 57 : pas de `newArchEnabled`, `splash` racine, `android.edgeToEdgeEnabled`.
- Versions SDK exactes : voir package.json (expo-doctor doit être à 0 erreur).
- Icônes : uniquement `@/components/icons` (UIcons Rounded de Flaticon, contours dans `icons.data.ts`). Mention Flaticon obligatoire dans Réglages tant qu'il n'y a pas d'abonnement Premium.
- Android : lire un PDF choisi par son adresse `content://` (`copyToCacheDirectory: false`), avec repli sur `expo-file-system/legacy`.
- Le moteur Hermes supporte mal les grosses expressions régulières : l'analyseur PDF lit tout à la main.
- Jest ne charge pas Better Auth (ESM) : `@/features/account/auth-client` est remplacé par `__tests__/mocks/auth-client.ts`.
- Choix entre options : `Segmented` (pastille qui glisse), jamais de fond qui saute.
- Collision de noms : ne pas avoir deux `Button.tsx`/`Card.tsx` (systèmes de fichiers insensibles à la casse).
