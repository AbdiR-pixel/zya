# Direction artistique — « Sel & Basalte »

## Pourquoi tout refaire

Audit du système précédent (3 décembre 2026) :

| Constat | Mesure |
|---|---|
| Identité empruntée | composants suiss/ui recolorés ; aucune forme, aucun motif propre à l'app |
| Valeurs en dur | 6 couleurs et 36 espacements hors tokens |
| Coins | aucun coin continu (`borderCurve`) : les rayons iOS paraissent « cassés » |
| Matières | barre d'onglets opaque ; réglage « réduire la transparence » ignoré |
| Texte agrandi | 3 textes seulement plafonnent le grossissement : risque de mise en page cassée |
| Mouvement | ressorts réglés à la main, sans échelle commune ; rebond partout, même sans geste |
| Bloub | 5 humeurs, un seul visage, aucune partie du corps animée |

Verdict : propre, mais sans idée. On repart de zéro, avec une direction.

## L'idée

**Le lac Assal**, à Djibouti : le point le plus bas d'Afrique. Une croûte de **sel** blanc, du
**basalte** noir, une eau **turquoise**, un soleil qui ne s'éteint pas. Réviser, c'est ça : une
connaissance qui se dépose couche après couche et finit par cristalliser.

- Le **sel** et le **basalte** sont la toile : calme, chaude, sans bruit. Ce sont aussi les deux
  tons du logo.
- Le **lagon** est l'action : une seule couleur pour « avancer ».
- Les **humeurs** de Bloub apportent la couleur au bon moment : le soleil quand on réussit,
  le lilas quand on se concentre, la baie quand on fête.

## Cinq principes

1. **Surface calme, moments vifs.** L'écran au repos est sel et basalte. La couleur arrive avec
   un sens (réussi, attention, fête) et repart. Jamais deux couleurs d'action sur un écran.
2. **Tout vient du logo.** Rayon = 1/6 du côté (comme les blocs du logo), coins continus,
   motif d'**emboîtement** (un bloc de couleur dépasse en bas à gauche d'une carte, comme le
   second bloc du logo), **fenêtre ronde** pour les icônes et avatars.
3. **Physique et interruptible.** Tout bouge en ressort critique (aucun rebond) par défaut ; le
   rebond est réservé aux gestes lancés et aux célébrations. Un retour visuel au doigt posé,
   jamais au doigt levé. Rien ne bloque l'appui pendant une animation.
4. **Bloub est l'émotion de l'interface.** Il a un corps (deux blocs qui s'étirent, se tassent,
   se décalent), un visage (yeux, sourcils, bouche, joues) et seize humeurs. Il ne parle que
   pour aider.
5. **Lisible d'abord.** Contraste AA vérifié par les tests, texte qui grandit jusqu'à ×1,6 sans
   casser, mouvement réduit = fondus, transparence réduite = surfaces pleines.

## Couleurs

| Rôle | Clair | Sombre |
|---|---|---|
| Fond (sel) | `#F4F1EA` | `#0F0E0B` |
| Carte | `#FBF9F4` | `#1A1813` |
| Surélevé | `#FFFFFF` | `#24211B` |
| Encre (basalte) | `#16140F` | `#F2EEE6` |
| Texte discret | `#625B4F` | `#A9A190` |
| **Lagon** (action) | `#19C2AE`, texte encre | `#2BD4BF`, texte encre |

Six couleurs d'humeur, chacune en trois teintes (plein, doux, texte) :

| Humeur | Plein | Sens |
|---|---|---|
| Soleil | `#FFC53D` | joie, série, récompense |
| Mousse | `#3DBB6B` | réussi |
| Corail | `#FF7759` | attention douce, « Je n'ai pas compris » |
| Brique | `#E0453A` | erreur, suppression |
| Lilas | `#9B8CFF` | concentration, réflexion, sommeil |
| Ciel | `#4FA8FF` | information, curiosité |
| Baie | `#E5579A` | amour, fête |

## Typographie

- **Bricolage Grotesque** (titres) : un grotesque à caractère, un peu bricolé, chaleureux ;
  serré en grand (−2 %), comme le veut le dessin optique.
- **Figtree** (texte) : géométrique et douce, très lisible petit.
- **Caveat** (annotations manuscrites seulement).

Échelle : 40 / 30 / 24 / 20 / 17 / 15 / 13 / 12, interlignage serré en grand, large en petit.

## Mouvement (ressorts au format Apple : amortissement, réponse)

| Nom | Amortissement | Réponse | Usage |
|---|---|---|---|
| `press` | 1,0 | 0,15 s | appui, relâché |
| `snap` | 1,0 | 0,30 s | pastilles, onglets, interrupteurs |
| `move` | 1,0 | 0,40 s | déplacements, apparitions |
| `sheet` | 0,8 | 0,30 s | feuilles et cartes lancées au doigt |
| `bounce` | 0,7 | 0,35 s | célébrations |
| `alive` | 0,55 | 0,40 s | Bloub seulement |

## Matières

Barre d'onglets et en-têtes flottants en verre dépoli (flou + voile), le contenu passe dessous.
Une surface large paraît plus épaisse (flou plus fort, ombre plus profonde). Avec « réduire la
transparence », toutes les matières deviennent pleines.
