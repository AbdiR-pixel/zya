@AGENTS.md

# CLAUDE.md — contexte du projet (lu automatiquement par Claude Code)

## Le projet
**Zya** : copie d'ASH (dépôt `ash-app`, à ne pas modifier) pour les cours d'électrotechnique de la copine de l'auteur. Même code, même design, même moteur de révision ; seuls changent le nom et le contenu : ses cours sont **intégrés à l'app** (`src/content`), en français.
- Cours installés : Circuits électriques (chapitres 3 à 6), Statistique et analyse de données, Mesure et instrumentation, Systèmes énergétiques (chapitres 4 à 6) et Academic reporting. Aucun cours annoncé (`UPCOMING` vide). Ajouter un cours : voir `docs/adding-a-course.md`.
- Deux fonctions propres à Zya : le **Fil** (onglet, cartes plein écran à faire défiler, quiz flash toutes les 4 cartes, favoris, « À revoir ») et les **Problèmes difficiles** (mode de révision `problems`, solution dévoilée étape par étape).
- Le reste vient d'ASH tel quel : matières ajoutées à la main, import PDF/texte, sessions Leitner, examens, progrès, Bloub, compte facultatif.
Utilisatrice principale : une étudiante. Pays de l'auteur : Djibouti (langue de l'UI : français).

## Cours intégrés (spécifique à Zya)
- Format : `src/content/types.ts`. Un cours = `src/content/courses/<id>.ts` + une ligne dans `src/content/index.ts`.
- Correspondance avec le modèle d'ASH (`src/features/content/course.mapper.ts`) : cours → matière `zya-<id>`, chapitre → document `course`, carte du fil → fiche, QCM → `mcq`, problème → carte `problem` (colonne `steps`).
- Installation au lancement (`src/db/courses.repository.ts`, appelée par `getDatabase`) : insère le nouveau, met à jour le texte, garde la progression, saute tout si l'empreinte n'a pas changé. Les identifiants de cartes dépendent du texte de la question (pas de la position) : corriger une coquille dans une question remet cette carte à zéro, rien d'autre.
- Balisage des textes : `<b> <sub> <sup> <br>`, `fr()`, `sq()`, lu par `src/features/content/rich.ts` et affiché par `<Rich>` (`src/components/content/Rich.tsx`). Tout texte de carte s'affiche avec `<Rich>`, jamais `<Txt raw>`.
- Migration 4 : colonnes `formula`, `steps`, `favorite`, `flagged`, `seenAt` et table `course_versions`.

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
- Code simple, aucune bibliothèque non demandée. Les seules ajouts autorisés : composants suiss/ui (MIT) et leurs dépendances, polices Bricolage Grotesque + Figtree (Caveat, Outfit et Inter retirées), icônes (voir V1-PLAN).
- Après chaque étape : `npx tsc --noEmit` et `npx jest` doivent passer.
- Pas de faux avis, pas d'affirmations non prouvées, vérifier les licences (images, polices, icônes, code copié).
- Les pages légales (confidentialité, CGU, cookies, remboursement, suppression de compte) vivent sur le **site vitrine**, pas dans l'app. L'app n'a que des **liens** (onboarding, réglages) ; le consentement = une ligne sous le dernier bouton de la présentation (« En continuant, tu acceptes… »).

## Marque
Zya garde la marque et le design d'ASH (seul le nom affiché change). ASH « Sel & Basalte » : logo (deux blocs emboîtés + fenêtre ronde), sel `#F4F1EA` / basalte `#16140F`, lagon `#19C2AE` pour l'action principale (texte encre dessus), 7 couleurs d'humeur pour le sens. Bricolage Grotesque + Figtree. Bloub = le logo vivant, 16 humeurs (`bloub-moods.ts`). Livre de marque : `docs/brand.md` (et le système en ligne « ASH Brand System »), direction : `docs/design/direction.md`, kit : `assets/brand/kit/`.

## Design (résumé)
**Zya (charte Framer, déc. 2026)** : thème clair seulement (pas de mode sombre). Tout ce qui se touche ou se pose = bordure d'encre 2 px + ombre d'encre pleine décalée vers le bas, via `HardShadow` (`src/components/kit/HardShadow.tsx`) : 3 px boutons d'en-tête, 4 px boutons/puces/tuiles, 6 px grandes cartes ; à l'appui la face descend sur l'ombre. Couleur d'un cours = son `mood` (`src/content`), lue par `subjectMood`. Onglets : Accueil, Matières | lecture (révision du jour) | Progrès, Réglages. Progrès = onglet `app/(tabs)/progress.tsx?focus=today|mastered|xp`, aussi ouvert par les puces de l'Accueil. Le Fil reste un écran des onglets, hors de la barre (entrée sur l'Accueil). Session de révision : fond = humeur du mode (`MODE_MOODS`), récap « série » sur fond ciel. Présentation (onboarding) : un écran par humeur (soleil, lilas, ciel, mousse, lilas). Durée de session = réglage `sessionSize` (5/10/20). Google : flux serveur Better Auth (`src/features/account/google.ts`, mode d'emploi dans `server/README.md`), schéma `zya://`. Le reste de ce résumé vient d'ASH.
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
