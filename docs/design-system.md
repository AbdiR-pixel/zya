# Design system

Direction : fond anthracite, sombre par défaut, halo coloré en bas des écrans d'accueil, grands titres en deux tons, cartes très arrondies, notes manuscrites. Un bleu pour l'action principale, des couleurs d'état qui ont un sens, peu d'éléments par écran. Les règles complètes
viennent du skill `minimal-mobile-frontend`.

## Où vivent les choses

| Dossier | Rôle |
|---|---|
| `src/components/ui`, `src/components/primitives` | Composants suiss/ui copiés dans le projet (MIT), adaptés aux tokens. **Seule implémentation visuelle.** |
| `src/components/kit` | API simple utilisée par les écrans (`Button label=…`, `Input label=…`). Couche fine posée sur `ui`, aucun rendu en double. |
| `src/components/motion` | Effet ASCII. |
| `src/components/ui/tokens.ts` | **Seule source des couleurs.** `src/constants/colors.ts` en dérive les noms de rôles. |

## Couleurs

| Rôle | Clair | Sombre |
|---|---|---|
| fond | `#f5f5f5` | `#1c1c1e` |
| carte | `#ffffff` | `#26262a` |
| texte | `#0a0a0a` | `#f4f5f7` |
| texte discret | `#595959` | `#a0a0a8` |
| action principale | `#2f6fed` (texte `#2558cf`) | `#2f6fed` (texte `#7fa8ff`) |
| succès / alerte / danger (fonds, traits, icônes) | `#16a34a` / `#f97316` / `#dc2626` | `#4ade80` / `#fb923c` / `#f87171` |
| succès / alerte / danger en texte | `#15803d` / `#b23a0a` / `#b91c1c` | comme ci-dessus |
| teintes de matières | bleu, violet, ambre, sarcelle, rose, vert | voir `src/components/ui/tokens.ts` |

Les contrastes sont vérifiés par `__tests__/colors-contrast.test.ts` : 4,5:1 pour le texte, 3:1 pour les icônes de matière. Un statut est toujours accompagné d'un mot ou d'une icône.
Danger en texte sur fond sombre 4,87, sur carte sombre 4,57. Un statut est toujours accompagné d'un mot ou d'une icône.

Compromis connu du skill : un champ sans bordure sur fond clair reste sous 3:1 pour sa limite. Le libellé visible
et l'anneau de focus compensent. Une bordure de 1 px résout ce point si on veut une conformité stricte.

## Typographie

Outfit pour les titres, Inter pour le texte, Caveat pour les notes manuscrites. La graisse vient de la famille chargée, pas de `fontWeight`.
Tailles : `src/constants/typography.ts`. Agrandissement système plafonné à 1,6.

## Formes

Cartes 28, grandes cartes et feuilles 30, tuiles et champs 16, plafond 30. Boutons et boutons d'icône entièrement ronds.
Cibles tactiles de 48 px. Icône et libellé séparés de 8 px.

## Mouvement

Interactions autour de 0,2 s, ressorts du skill dans `src/constants/spacing.ts`, retour d'appui au `pressIn`.
Exceptions décoratives assumées, jamais attendues par l'utilisatrice : écran de lancement (1,6 s, sans bloquer les appuis), effet ASCII (500 ms) et pulsation du squelette.
Barre d'onglets : pastille qui glisse et s'étire, icône qui rebondit, écran qui se décale. Lancement et barre sont maquettés dans Figma Motion (voir THIRD_PARTY.md), puis codés en Reanimated avec les mêmes temps.
Mouvement réduit : fondu court ou aucune animation.

## Vidéo de démonstration

Écran de l'onboarding : `assets/onboarding/demo.mp4`, muette, en boucle, 15 s environ, 480 px de large, H.264. Elle doit rester sous 4 Mo.
Pour la remplacer : garder le même nom de fichier et un rapport proche de 720 × 1480. À réenregistrer si les écrans montrés changent.

## Icônes

UIcons Rounded de Flaticon uniquement, générées dans `src/components/icons.data.ts`. Actif ou acquis en `fill`, sinon en `regular`.
Une matière choisit parmi 12 icônes teintées (`SubjectIcon`). La clé est rangée dans la colonne `emoji`, et les anciens émojis restent reconnus.

## Effet ASCII

Réservé aux chargements et aux titres d'onboarding. Le vrai texte porte le libellé d'accessibilité, le calque de
symboles est masqué aux lecteurs d'écran.
