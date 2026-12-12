# Checklist avant installation sur le téléphone

## Avant de construire
- [ ] `npm install` puis `npx expo install --fix` (alignement des versions natives)
- [ ] `npm run typecheck` sans erreur
- [ ] `npm test` au vert
- [ ] Version cohérente dans `app.json` et l'écran Réglages
- [ ] `android.package` / `ios.bundleIdentifier` définitifs (ils ne se changent pas après publication)

## Vérifications produit
- [ ] Recette manuelle de `docs/testing.md` passée en mode avion
- [ ] Aucune requête réseau : couper le Wi-Fi et les données, refaire le parcours complet
- [ ] Thèmes clair et sombre relus écran par écran
- [ ] Mouvement réduit et texte agrandi testés
- [ ] Les icônes et l'écran de démarrage sont en place dans `assets/`

## Construire
```bash
npx expo prebuild --clean          # si build native
eas build -p android --profile preview
```
Pour un usage strictement personnel, un APK `preview` installé directement suffit — pas besoin
du Play Store.

## Après installation
- [ ] Ouvrir, créer une matière, réviser, **forcer l'arrêt de l'application**, rouvrir : les données sont là
- [ ] Exporter les données et conserver le JSON ailleurs (il n'y a pas de cloud)

## Retour arrière
Aucune donnée n'est en ligne : revenir à la version précédente consiste à réinstaller l'APK
précédent. La base survit à la réinstallation d'une même application ; elle est perdue en cas de
désinstallation. **L'export JSON est le seul filet de sécurité** — le rappeler à l'utilisatrice.

## Ce qui n'est délibérément pas là
Comptes, analytics, crash reporting, notifications push, publicité. Chacun ajouterait une
dépendance réseau à une application dont la promesse est de fonctionner sans.
