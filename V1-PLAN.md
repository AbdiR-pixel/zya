# V1-PLAN.md — ce qu'il faut construire, dans cet ordre

Hypothèses par défaut (changer si l'auteur dit autre chose) : icônes **Phosphor** ; dossiers en minuscules, anglais, pluriel, sans accents/espaces ; UI en français.

## 0. Appliquer les correctifs
Copier `fixes/` par-dessus le projet (tsconfig.json, export.service.ts, pdf.service.ts), `npm i -D @types/jest@^29`, vérifier `npx tsc --noEmit` + `npx jest`. Tester l'export JSON et l'import PDF sur téléphone.

## 1. Design system (suiss/ui + tokens de l'auteur)
- Source : https://github.com/e-suiss/ui (MIT), variante React Native StyleSheet. Copier uniquement : button, text, input, card, switch, progress, skeleton, spinner, badge, checkbox, field, sheet, toast, screen, header, empty, page-indicator, tab-bar, bottom-bar + primitives + theme.ts (ThemeProvider, PortalHost).
- Remplacer la palette par défaut de suiss (bleu #0071e3) par les tokens N&B du skill. Polices Fredoka (titres) + Inter (texte) via expo-font. Fusionner avec `src/components/ui` existant : aucun doublon.
- Icônes dans la barre d'onglets : plus d'emoji, vraies icônes (Phosphor), libellé d'accessibilité sur chacune.
- Loader « thinking orbs » (rareformlabs, version canvas/DOM) : à porter en SVG + Reanimated, ou repli en shimmer. Vérifier la licence avant de copier.

## 2. Import PDF robuste
Le parseur maison (pako/FlateDecode) est fragile. Piste : pdf.js dans une WebView, hors ligne, avec repli « coller le texte ». Messages d'erreur clairs (scanné, trop gros, protégé). Loader orbs pendant le traitement. Tests sur 4–5 vrais PDF (cours, scanné, protégé).

## 3. Nouvelle boucle de révision
Carte → l'utilisateur répond → boutons clairs. Bouton **« Je n'ai pas compris »** → la carte devient **orange clair** avec icône ampoule et une explication plus simple et plus détaillée. v1 : champ `explanation` modifiable par l'utilisateur + interface `ExplanationProvider` prête à brancher une IA plus tard (sans IA, ne rien inventer ; l'indiquer dans l'UI).

## 4. Examens à choix multiples par niveaux
Niveaux : Facile, Normal, Difficile, Extrême, **Avancé (type SAT)** — ne pas utiliser la marque « SAT » comme affiliation (« inspiré du SAT », non affilié). Problèmes appliqués + questions de théorie, 4 choix A–D, correction + explication.
Gabarit de référence (structure, pas contenu final) : « Leyla achète 7 pains à 0,5 $ pièce, combien paie-t-elle ? » → A 3 $ · B 3,5 $ (correct) · C 5 $ · D 7 $.
Génération : modèles locaux sans IA pour la v1 ; interface prête pour IA.

## 5. Série (streak), motivation, carte de chaleur
- Série améliorée : jour de repos gratuit (1/semaine), alerte « série en danger », 3 suggestions en fin de session.
- Notifications locales (expo-notifications, demander la permission au bon moment) : « Courage, fais 15 min aujourd'hui ».
- Heatmap type GitHub (SVG) de l'activité.

## 6. Onboarding animé N&B
Inspiré de Wise / Luma (pas de copie d'assets). Petit personnage original ou animation abstraite N&B, ≤ 0,2 s par transition, pagination, bouton clair. Dernier écran : **liens** vers Confidentialité, CGU, Cookies/traceurs, Remboursement (URLs du site vitrine, variables dans `src/constants/links.ts`, valeur placeholder) + case de consentement non pré-cochée. Pas de pages légales dans l'app.

## 7. Réglages
Liens légaux, export JSON, suppression de toutes les données locales, thème, notifications. Si la synchro/compte est activée plus tard : suppression de compte accessible dans l'app (exigence Apple 5.1.1(v)).

## 8. Préparer sans implémenter (version commerciale)
Amis, invitation à réviser ensemble, classement : seulement le schéma SQLite/migration, aucune UI.

## Définition de « fini »
tsc propre, jest vert, expo-doctor 0 erreur, contraste vérifié, aucune animation > 0,2 s, aucun doublon de composant, THIRD_PARTY.md listant licences (suiss/ui, Fredoka, Inter, Phosphor, orbs).
