# Stratégie de test

```
        manuel sur téléphone      recette §62 · rare, décisif
      intégration (base)          repositories + migrations
   unitaires (logique pure)       nombreux, rapides — l'essentiel
```

## Couvert aujourd'hui — `npm test`

`__tests__/leitner.test.ts`
- progression de box, maîtrise atteinte une seule fois, retour en box 0, carte ratée révisable immédiatement, normalisation du résultat, barème de points.

`__tests__/gamification.test.ts`
- série : démarrage, lendemain, deux sessions le même jour, jour manqué, série expirée ;
- fin de session : cumul XP, quiz parfait, badges attribués une seule fois, objectif du jour remis à zéro à minuit ;
- niveaux et saturation au dernier palier.

`__tests__/generator.test.ts`
- mélange fiches / QCM, quatre propositions distinctes avec une seule bonne réponse, texte vide sans bruit ;
- validation : nettoyage du nom, refus du vide, refus des doublons de propositions.

Ces modules sont volontairement sans React ni SQLite : ils tournent en millisecondes.

## À ajouter ensuite

| Zone | Type | Priorité |
|---|---|---|
| Repositories sur base en mémoire | intégration | haute — c'est là que vit la persistance |
| Migrations (v0 → v1, puis v1 → v2 le jour venu) | intégration | haute |
| `SubjectForm` : la saisie survit aux rerenders | composant (RNTL) | haute — c'est le bug du §46 |
| `useStudySession` : file vide, abandon en cours | hook | moyenne |
| `pdf.service` sur un corpus de PDF réels | intégration | moyenne |
| Rendu des écrans avec texte ×1,6 | visuel | basse |

## Recette manuelle (§62, à refaire avant chaque livraison)

1. Mode avion activé.
2. Créer « Mathématiques ».
3. Coller un cours → prévisualiser → créer les cartes.
4. Importer un PDF texte → vérifier le nombre de caractères lus.
5. Importer un PDF scanné → vérifier le message de repli.
6. Créer une carte à la main, puis un QCM.
7. Lancer une session Défi de 10 cartes, se tromper volontairement deux fois.
8. Vérifier feedback, XP, série, récapitulatif.
9. Fermer l'application **complètement**, rouvrir : tout doit être là.
10. Relancer une session : les cartes ratées reviennent, les maîtrisées non.
11. Exporter les données, vérifier le fichier JSON.
12. Activer « Réduire les animations » et « Texte plus grand » dans le système, refaire une session.

Si ce parcours passe intégralement, le MVP est viable.
