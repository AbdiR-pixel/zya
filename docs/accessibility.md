# Audit d'accessibilité — WCAG 2.1 AA

## Contrastes (1.4.3 / 1.4.11)

| Paire | Ratio | Verdict |
|---|---|---|
| ink `#111` sur canvas `#F7F7F5` | ≈ 17,4:1 | AAA |
| ink-muted `#6F6F6F` sur canvas | ≈ 4,9:1 | AA |
| onPrimary `#FFF` sur primary `#0075DE` | ≈ 4,7:1 | AA |
| danger `#B3261E` sur dangerSoft | ≈ 6,3:1 | AA |
| ink `#F5F5F5` sur canvas sombre `#0F0F0F` | ≈ 17,1:1 | AAA |
| primary sombre `#5FAEFF` sur `#0F0F0F` | ≈ 8,6:1 | AAA |

Le bleu clair du thème sombre a été remonté depuis `#0075DE` (≈ 2,9:1 sur fond noir, échec)
vers `#5FAEFF`, et le texte des boutons pleins y passe en bleu nuit.

## Information jamais portée par la seule couleur (1.4.1)

- Réponse de QCM : glyphe **✓ / ✕** + bordure 2px + libellé lu « Bonne réponse » / « Réponse incorrecte ».
- Feedback : titre textuel « ✓ Correct » / « ✕ Incorrect » avant toute couleur.
- Sélection d'un brouillon : pastille cochée, pas seulement une bordure bleue.
- Badge non obtenu : opacité **et** texte « À débloquer ».

## Zones tactiles (2.5.5)
`MIN_TOUCH = 44` appliqué aux boutons, boutons d'icône, pastilles d'emoji, segments et
pastilles de matière. Les options de QCM font 56px de haut.

## Nom, rôle, valeur (4.1.2)
Chaque élément interactif porte un `accessibilityRole` (`button`, `radio`, `checkbox`,
`progressbar`) et un libellé explicite. Les barres exposent `accessibilityValue` en pourcentage.
Les emojis purement décoratifs sont masqués (`importantForAccessibility="no"`).

## Taille de texte système (1.4.4)
`allowFontScaling` reste actif ; `maxFontSizeMultiplier` à 1,6 évite les ruptures de mise en page.
Les libellés longs sont tronqués proprement, jamais rognés.

## Mouvement réduit (2.3.3)
`AccessibilityInfo.isReduceMotionEnabled()` est écouté en direct et combiné au réglage interne.
Le retournement de carte, la feuille modale, les barres et les entrées deviennent des fondus
courts. Aucun contenu n'est supprimé, seule la trajectoire change.

## Annonces dynamiques
Toasts et feedback portent `accessibilityLiveRegion="polite"` : le verdict est lu sans voler
le focus en cours de session.

## Limites connues
- Pas de test réel VoiceOver / TalkBack : à faire en phase 9 avec l'utilisatrice.
- L'ordre de lecture des tuiles de statistiques suit l'ordre visuel, non vérifié au lecteur d'écran.
- Aucun raccourci clavier (application tactile ; le clavier Bluetooth n'est pas un cas d'usage).
