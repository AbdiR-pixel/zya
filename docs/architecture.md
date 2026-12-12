# Architecture

## Contexte

Application personnelle, mono-utilisatrice, hors ligne, sans compte. La contrainte dominante
n'est pas l'échelle : c'est la **friction de démarrage**. Toute décision est arbitrée par
« est-ce que ça aide à commencer plus vite ou à mieux retenir ? » (§77).

## Flux

```
UI (app/, components/)
  ↓  props, état local uniquement
hooks (useSubjects, useSubject, useStudySession, useProgress)
  ↓  orchestration
services (subject, cards, study, leitner, scoring, gamification, generator, pdf, export)
  ↓  objets métier
repositories (subjects, documents, cards, sessions, stats)
  ↓  SQL
SQLite (expo-sqlite)
```

Règle appliquée partout : **un composant n'importe jamais un repository**. Cela rend les
règles d'apprentissage testables sans émulateur (`__tests__/`).

## ADR-001 — SQLite plutôt que JSON / AsyncStorage

**Décision :** SQLite via `expo-sqlite`, migrations versionnées par `PRAGMA user_version`.

| Option | Pour | Contre |
|---|---|---|
| AsyncStorage (JSON) | trivial | tout relire/réécrire à chaque révision ; pas de tri ni de filtre |
| SQLite | requêtes de file de révision en SQL, relations, montée en charge | schéma à migrer |

La file de révision (§50) est un `ORDER BY` à quatre critères : en JSON il faudrait charger
toutes les cartes de la matière en mémoire à chaque session. **Conséquence :** toute évolution
du schéma passe par une nouvelle migration, jamais par un `DROP`.

## ADR-002 — Extraction PDF en JavaScript pur

**Décision :** lecture du fichier en base64 (`expo-file-system`), décompression des flux
FlateDecode avec `pako`, relecture des opérateurs `Tj`/`TJ`.

| Option | Pour | Contre |
|---|---|---|
| Service serveur | robuste, OCR possible | envoie les cours en ligne — contraire au §32 |
| Module natif | complet | sort d'Expo Go, complexifie l'installation |
| JS pur (retenu) | hors ligne, zéro configuration | échoue sur les PDF scannés ou chiffrés |

**Conséquence assumée :** l'échec est un cas nominal, pas un bug. Il affiche le message du
§12.2 et propose le collage de texte. Les PDF scannés relèvent de l'OCR, classé P2.

## ADR-003 — Génération de cartes sans IA

**Décision :** moteur heuristique local (définitions `Terme : définition`, tournures
« X est… », textes à trous, QCM à distracteurs tirés des définitions voisines).

L'IA reste un ajout possible en P2 (§15 niveau 2), branché derrière la même interface
`generateDrafts(texte) → DraftCard[]`. **L'architecture ne dépend pas de l'IA**, et toute
carte proposée est relue et sélectionnée avant enregistrement.

## ADR-004 — État local plutôt que store global

**Décision :** pas de Redux/Zustand. Les écrans rechargent au focus (`useFocusEffect`), les
formulaires détiennent leur saisie.

C'est la réponse architecturale au bug de saisie du §46 : le formulaire (`SubjectForm`) est un
composant autonome, donc le parent ne peut plus le recréer à chaque caractère. Un store global
réintroduirait exactement ce risque pour un bénéfice nul à cette échelle.

**À revisiter si** l'app gagne la synchronisation multi-appareils ou des écrans partageant un
état vivant.

## Points de vigilance

- `nextReviewAt` est un timestamp local : un changement de fuseau décale les échéances d'au plus une journée, sans perte de données.
- Les dates de série utilisent la date **locale** (`dayKey`), jamais UTC — sinon la série casserait après minuit pour certains fuseaux.
- L'import insère les cartes dans une transaction unique : une coupure laisse la base cohérente.
