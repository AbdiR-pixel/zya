# Composants, polices et icônes tiers

| Élément | Licence | Source | Utilisation | Vérifié le |
|---|---|---|---|---|
| suiss/ui (`@esuiss/ui` 0.22.0), © 2026 ademceper | MIT | https://github.com/e-suiss/ui | `src/components/ui`, `src/components/primitives`, copiés puis adaptés aux tokens noir et blanc | 2026-11-03 |
| UIcons Rounded (`@flaticon/flaticon-uicons` 3.3.1), Flaticon | Licence Flaticon : usage gratuit avec mention obligatoire, sans mention avec un abonnement Premium | https://www.flaticon.com/uicons | `src/components/icons.data.ts` : contours extraits des polices du paquet, sans fichier d'icône brut. Mention affichée dans Réglages > À propos | 2026-11-04, à relire avant publication |
| Outfit (`@expo-google-fonts/outfit`) | SIL OFL 1.1 | https://fonts.google.com/specimen/Outfit | Titres | 2026-11-05 |
| Caveat (`@expo-google-fonts/caveat`) | SIL OFL 1.1 | https://fonts.google.com/specimen/Caveat | Notes manuscrites | 2026-11-05 |
| Inter (`@expo-google-fonts/inter`) | SIL OFL 1.1 | https://fonts.google.com/specimen/Inter | Texte | À relire avant publication |

## Compte, IA et serveur

| Élément | Licence | Utilisation |
|---|---|---|
| Better Auth (`better-auth`, `@better-auth/expo`) 1.7.29 | MIT | comptes (app et `server/`) |
| Express 5.3 | MIT | `server/` |
| SDK Anthropic (`@anthropic-ai/sdk`) 1.16 | MIT | appels à Claude depuis `server/` |
| Zod 4.6 | MIT | validation des entrées et de la sortie de l'IA |
| tsx, TypeScript | MIT, Apache-2.0 | exécution et vérification du serveur |
| expo-secure-store, expo-network, expo-web-browser | MIT | session chiffrée sur le téléphone, connexion Google |

## Marque

- **Logo ASH** : fourni par l'auteur ; redessiné en vecteur à partir de ses mesures (`docs/brand.md`).
- **Bloub** : dessiné pour le projet à partir du logo.

## Code écrit pour ce projet, sans copie

- **Effet ASCII** (`src/components/motion/AsciiReveal.tsx`, `src/lib/ascii-reveal.ts`) : idée inspirée de https://quanhoangindex.github.io/ascii-reveal/, dont la page n'indique aucune licence. Aucun code n'en est repris ni installé.

## Écarté pour l'instant

- **Thinking orbs** (rareformlabs) : paquet web uniquement (canvas). Non porté et non copié, donc licence non concernée pour l'instant. Les chargements utilisent l'effet ASCII à la place.

## Médias de l'app

- **Vidéo de démonstration** (`assets/onboarding/demo.mp4`) : enregistrée depuis l'app elle-même, sans contenu tiers. Le texte visible provient d'un document de test écrit pour le projet.

## Inspirations, sans copie

- **Direction visuelle** : captures de l'app Streakl fournies par l'auteur. Ni nom, ni texte, ni illustration, ni code n'en sont repris.
- **Pile de cours** (`src/components/subjects/SubjectDeck.tsx`) : idée de la carte envoyée derrière, vue sur Card Swap (https://bencho.dev/blocks/card-swap). Aucun code n'en est repris.

## Maquettes de mouvement

Fichier Figma « Revision — motion de l'app » : https://www.figma.com/design/OFhGN58BPooQElNxPcPTKj (lancement et barre d'onglets). Aucun code ni animation Lottie n'y est repris d'un tiers.
