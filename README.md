# Zya

Application de révision construite sur le code et le design d'**ASH** (dépôt `ash-app`, inchangé), avec les cours
d'électrotechnique déjà installés, en français :

- **Circuits électriques**, chapitres 3 à 6 (Dr Deka Moussa Djama) ;
- **Statistique et analyse de données** (Abdek Mohamed).

Au total : 107 cartes de fil, 77 QCM, 30 problèmes difficiles, dont 3 cartes « Attention » qui corrigent ses notes de cours.
Systèmes énergétiques et Mesure et instrumentation sont annoncés « bientôt » : voir [`docs/adding-a-course.md`](docs/adding-a-course.md).

Ce que Zya ajoute à ASH :

- **Fil** (onglet du milieu) : le cours en cartes plein écran, qu'on fait défiler une par une comme un fil Instagram.
  Un quiz flash toutes les 4 cartes, filtres par cours, ★ Favori, ◎ À revoir (les quiz ratés y vont tout seuls), mélange.
- **Problèmes difficiles** : nouveau mode de révision (et raccourci sur la page de chaque cours). Énoncé, solution
  dévoilée étape par étape, réponse et vérification, puis « À revoir » / « J'ai réussi » qui alimente la répétition espacée.
- **Progrès → Tes cours** : cartes du fil vues, quiz réussis, problèmes réussis, cours par cours.

Tout le reste est celui d'ASH : sessions (Rapide, Fiches, Quiz, Défi), boxes Leitner, examens, série, badges, Bloub,
matières ajoutées à la main, import PDF ou texte, compte facultatif.

Contexte et règles : `CLAUDE.md`, marque : `docs/brand.md`, API : `server/README.md`, licences : `THIRD_PARTY.md`.
Expo SDK 58 · React Native 0.88 · TypeScript · SQLite. Hors ligne par défaut ; un compte facultatif ajoute l'IA (Claude) et la sauvegarde, via l'API du dossier `server/`.

## Avec le compte et l'IA

```bash
cd server && npm install && cp .env.example .env   # remplir BETTER_AUTH_SECRET et ANTHROPIC_API_KEY
npm run dev
```

Puis dans `.env` à la racine de Zya : `EXPO_PUBLIC_API_URL=http://<IP du PC>:3000` et `npx expo start --clear`.

## Démarrer

```bash
npm install
npx expo install --fix     # aligne chaque paquet expo-* sur la version exacte du SDK installé
npx expo-doctor            # vérifie qu'aucune incohérence de version ne subsiste
npx expo start             # puis « a » pour Android
```

`--fix` est l'étape qui compte : les numéros de version posés dans `package.json` sont des
bases de départ raisonnables, pas des valeurs figées. Expo réécrit chaque paquet `expo-*` sur
le numéro exact attaché à la version d'`expo` installée — c'est la méthode officielle, plus
fiable que n'importe quelle liste de versions écrite à la main.

### Versions

Les versions exactes sont dans `package.json` (SDK 58 : `expo` ~58.0.0, `react-native` 0.88.1, `react` 19.3.0, `react-native-reanimated` 4.7.1, `react-native-worklets` 0.13.0). `npx expo-doctor` doit passer sans erreur.

`react-dom` est épinglé explicitement sur la même version que `react` : sans ça, `npm install`
résout `react-dom` sur sa toute dernière version, qui peut exiger un `react` plus récent que
celui qu'Expo attend, et l'installation échoue en `ERESOLVE`. Si ça se reproduit après une
mise à jour, aligner les deux versions résout le conflit.

`expo-constants` et `expo-linking` sont listés en dépendance directe : ce sont des pairs
requis par `expo-router`, `expo-doctor` les signale sinon comme manquants.

`app.json` ne contient plus `newArchEnabled`, `splash` (top-level) ni `android.edgeToEdgeEnabled` :
ces trois clés ont disparu du schéma de configuration depuis SDK 55 (New Architecture devenue
la seule architecture, edge-to-edge obligatoire par défaut sur Android). Le splash passe
maintenant par le plugin `expo-splash-screen` déclaré dans `plugins`.

Le mode Expo Go suffit pour tout le MVP (SQLite, sélection de fichiers, haptique, animations).

```bash
npm test         # tests unitaires de la logique métier
npm run typecheck
```

## Ce que fait l'application

Boucle principale : **importer un cours → le découper → réviser → se tromper → comprendre → recommencer**.

- Matières, documents (PDF ou texte collé), cartes (fiches et QCM)
- Import PDF lu **sur l'appareil** (texte sélectionnable), erreurs claires (scanné, protégé, trop gros), repli vers le collage
- « Je n'ai pas compris » : carte orange clair et explication modifiable (sans IA, rien n'est inventé)
- Examens à choix multiples sur 5 niveaux, calcul généré localement et théorie tirée des cartes
- Génération de supports **sans IA ni réseau** : définitions, QCM à distracteurs plausibles, textes à trous
- Sessions courtes de 5, 10 ou 12 cartes — modes Rapide, Fiches, Quiz, Défi
- Répétition espacée en boxes 0→3, niveaux de maîtrise Découverte → Maîtrise
- XP, niveaux, série avec un jour de repos gratuit par semaine, alerte « série en danger », 6 badges
- Carte de chaleur de l'activité, rappel quotidien local, trois suggestions en fin de session
- Export JSON, suppression totale des données, thème clair/sombre/système

## Architecture

```
UI (app/, src/components/) → hooks → services → repositories → SQLite
```

Aucun composant ne parle à la base directement. Les règles métier (Leitner, points, série,
badges, génération) sont des fonctions pures testées sans React ni SQLite.

```
app/                    écrans (Expo Router)
  (tabs)/               Accueil · Bibliothèque · Progrès · Réglages
  subject/ content/ study/
src/
  components/ui/        suiss/ui (MIT), adapté aux tokens du thème
  components/kit/       API simple des écrans, posée sur ui/
  components/motion/    effet ASCII
  components/{subjects,content,study,progress}/
  features/             logique métier par domaine
  db/                   migrations + repositories
  hooks/ lib/ constants/ theme/ types/
docs/                   architecture, design system, handoff, a11y, tests, déploiement
```

## Documentation

| Fichier | Contenu |
|---|---|
| `docs/architecture.md` | décisions techniques et leurs compromis |
| `docs/design-system.md` | tokens, composants, états |
| `docs/handoff.md` | specs écran par écran |
| `docs/accessibility.md` | audit WCAG 2.1 AA |
| `docs/testing.md` | stratégie de test et plan de recette |
| `docs/deploy-checklist.md` | avant de mettre l'app sur le téléphone |

## Construire l'APK Android

Le profil `preview` de `eas.json` produit un fichier `.apk` à installer directement sur le téléphone.

```bash
npm install -g eas-cli
eas login
eas init            # une seule fois : relie le projet au compte Expo
eas build -p android --profile preview
```

À la fin, EAS donne un lien de téléchargement de l'APK. L'app fonctionne hors ligne ; la sauvegarde et Google ne s'affichent que si `EXPO_PUBLIC_API_URL` est défini au moment du build.
