# Ajouter un cours à Zya

Exemple : **Systèmes énergétiques** (`energie`). Aucun écran à toucher : le fil, les questions, les problèmes,
la page du cours et les progrès se construisent à partir du contenu.

## 1. Écrire le fichier du cours

Créer `src/content/courses/energie.ts` sur le modèle de `src/content/courses/circuits.ts` :

```ts
import { fr } from '../markup';
import { defineCourse } from '../types';

export const energie = defineCourse({
  id: 'energie',                      // ne plus jamais le changer
  name: 'Systèmes énergétiques',
  short: 'Énergie',                   // nom court des filtres du fil
  mood: 'coral',                      // couleur du cours (sun, sky, coral, lilac, moss, berry)
  icon: 'physics',                    // une clé de SUBJECT_ICONS (book, math, physics…)
  description: 'Energy systems · enseignant · niveau',
  chapters: [
    {
      id: 'ch1',                      // ne plus jamais le changer
      title: 'Ch. 1 · Puissance en alternatif',
      cards: [
        // Carte du fil : titre, corps, formule et exemple facultatifs
        { t: 'Puissance active', b: 'P = U·I·cos φ, en <b>watts</b>.', f: `P = U I cos φ`, ex: 'Un radiateur…' },
        // Une correction des notes de cours : titre qui commence par « Attention »
        { t: 'Attention : cos φ', b: 'Dans tes notes : … Plus précisément : …' },
      ],
      questions: [
        // QCM : 4 propositions, `a` = index de la bonne, `e` = explication
        { q: 'L’unité de la puissance réactive est :', o: ['W', 'VA', 'var', 'J'], a: 2, e: 'Q se mesure en var.' },
        // Problème difficile : type 'pb', étapes dans l'ordre, réponse, vérification facultative
        { type: 'pb', q: 'Énoncé…', steps: ['Étape 1…', 'Étape 2…'], ans: 'P = 1,2 kW', check: 'Vérification…' },
      ],
    },
  ],
});
```

Balisage accepté dans tous les textes : `<b>`, `<sub>`, `<sup>`, `<br>`, `&nbsp;`, `&lt;`, `&gt;`,
`fr(a, b)` pour une fraction, `sq(a)` pour une racine (`import { fr, sq } from '../markup'`).

## 2. L'enregistrer

Dans `src/content/index.ts` : l'importer, l'ajouter à `COURSES`, et retirer sa ligne de `UPCOMING`.

## 3. Vérifier

```bash
npx tsc --noEmit   # le format est vérifié par defineCourse
npx jest           # balisage lisible, QCM à 4 propositions, problèmes à 2 étapes au moins…
```

Mettre à jour les nombres attendus dans `__tests__/courses.test.ts` (cartes, QCM, problèmes).

Au prochain lancement, l'app installe le cours. Plus tard, corriger un texte est sans risque :
la progression est gardée. Seule exception : changer le **titre** d'une carte ou le **texte d'une question**
crée une nouvelle carte (l'ancienne et son historique disparaissent), parce que c'est ce texte qui l'identifie.
