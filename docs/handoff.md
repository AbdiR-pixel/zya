# Spécifications écran par écran

Chaque écran répond à trois questions : **où suis-je · que puis-je faire · comment revenir**
(§68). Gouttière horizontale 16px, interlignes de section 24px, zone tactile minimale 44×44.

> Écrans ajoutés depuis cette spécification : `app/exam/[subjectId].tsx` (examens), panneau « Je n'ai pas compris » en session, carte de chaleur dans Progrès, liens légaux et rappel dans Réglages.

## Première ouverture — `app/onboarding.tsx`
Quatre écrans paginés, balayage ou bouton « Suivant », « Passer » mène au dernier. Formes abstraites en noir et blanc.
Dernier écran : liens légaux (site vitrine) et case de consentement non cochée, obligatoire pour « Commencer à réviser ».
Aucun compte ni permission demandée. Le drapeau `onboarded` et la date de consentement sont persistés.

## Accueil — `app/(tabs)/index.tsx`
1. Salutation selon l'heure + série si elle est vivante.
2. **Objectif du jour** : 5 cartes, barre de progression, CTA « Commencer ».
3. **Continuer** : la première matière ayant des cartes à revoir, avec son compte.
4. **Tes matières** : pastilles, plus « + Ajouter ».

Aucune autre statistique : elles vivent dans l'onglet Progrès (§7.2).
Vide → invitation à créer la première matière.

## Bibliothèque — `app/(tabs)/library.tsx`
Liste des matières : pastille colorée, nom, `n cartes · n à revoir`, barre de maîtrise.
Création dans une feuille modale portant `SubjectForm`. Le paramètre `?create=1` ouvre
directement la feuille depuis l'accueil.

## Matière — `app/subject/[id].tsx`
Compteurs (cartes / à revoir / maîtrisées), barre de maîtrise, trois actions d'icônes
(modifier, cartes, supprimer), liste des contenus, CTA collé en bas : « Réviser maintenant »
ou « Ajouter du contenu » si la matière est vide.
Suppression : confirmation nommant la matière et ses conséquences (§57).

## Ajout de contenu — `app/content/add.tsx`
Trois portes : PDF, texte collé, carte manuelle. Aucune n'est privilégiée visuellement.

## Import PDF — `app/content/import-pdf.tsx`
États `pick → reading → preview | failed`, tous annoncés à l'écran (§45).
Échec : titre « Impossible de lire correctement ce PDF », cause, deux pistes, CTA « Coller le texte ».
Prévisualisation : nombre de caractères lus, titre modifiable, cartes proposées, sélection carte par carte.

## Import de texte — `app/content/import-text.tsx`
Zone multiligne 220px → « Créer mes supports » → prévisualisation identique.
Le texte reste en mémoire tant que rien n'est validé.

## Carte manuelle — `app/content/manual-card.tsx`
Bascule Fiche / QCM. QCM : quatre propositions, la bonne se désigne en touchant sa pastille,
explication facultative. Difficulté en segments. Même écran pour la création et l'édition (`?cardId=`).

## Session — `app/study/session.tsx`
En-tête : croix d'arrêt + progression `n / total`.
- **Fiche** : carte 280px, appui pour retourner, puis « À revoir » / « Je savais ».
- **QCM** : question puis quatre options ; la sélection verrouille les autres et déclenche le feedback.
- **Ouverte** : champ libre, puis comparaison avec la réponse attendue et auto-évaluation.

Feedback : verdict (glyphe + texte), points, bonne réponse si erreur, explication si disponible,
puis « Continuer ». Arrêt en cours : ce qui est déjà répondu est enregistré.

## Récapitulatif — `app/study/recap.tsx`
« Session terminée ✨ », +XP, bonnes réponses, série, une phrase d'encouragement calibrée sur
le score, badge uniquement s'il vient d'être débloqué (seule animation de célébration).
Deux sorties : « Réviser encore » / « Retour à l'accueil ».

## Progrès — `app/(tabs)/progress.tsx`
Niveau + barre XP, quatre tuiles (série, cartes maîtrisées, sessions, XP), maîtrise par matière,
badges obtenus et à obtenir.

## Réglages — `app/(tabs)/settings.tsx`
Apparence (système / clair / sombre), animations, haptique, sons (désactivés par défaut),
export JSON, suppression totale avec confirmation, version.

## Cas limites couverts
Matière sans carte · mode sans carte du bon type · file de révision vide · PDF illisible ·
texte trop court · noms longs (`numberOfLines` + ellipse) · texte système agrandi jusqu'à ×1,6 ·
suppression pendant la navigation (écran « Cette matière n'existe plus »).
