# API ASH

Express 5 + TypeScript (exécuté par `tsx`), Better Auth, SQLite intégré à Node (`node:sqlite`),
Claude pour l'IA. Node 24 ou plus.

L'app reste utilisable sans ce serveur : il n'ajoute que le compte, l'IA et la sauvegarde.

## Démarrer

```bash
cd server
npm install
cp .env.example .env      # puis remplir BETTER_AUTH_SECRET et ANTHROPIC_API_KEY
npm run dev               # http://0.0.0.0:3000
```

Dans l'app (`ash-app/.env`) : `EXPO_PUBLIC_API_URL=http://<IP du PC>:3000`, puis
`npx expo start --clear`. Sur un vrai téléphone, `localhost` désigne le téléphone : mettre l'IP
du PC sur le même Wi-Fi, ou passer par `adb reverse tcp:3000 tcp:3000` avec un câble.

## Routes

| Méthode | Chemin | Accès | Rôle |
|---|---|---|---|
| GET | `/health` | public | état, IA activée ou non |
| * | `/api/auth/*` | public | Better Auth : inscription, connexion, session, suppression du compte |
| GET | `/v1/me` | compte | profil et quota IA du jour |
| POST | `/v1/ai/cards` | compte | `{ text, language, count }` → cartes (fiches et QCM) avec explications |
| POST | `/v1/ai/explain` | compte | `{ question, answer, language }` → explication plus simple |
| GET | `/v1/backup` | compte | dernière sauvegarde (ETag, `304` si inchangée) |
| PUT | `/v1/backup` | compte | remplace la sauvegarde (5 Mo au plus) |

Erreurs : toujours `{ "error": "<code>" }` avec un code stable (`unauthorized`,
`quota_exceeded`, `rate_limited`, `text_too_long`, `ai_busy`…) que l'app traduit.

## Limites de débit

| Portée | Règle |
|---|---|
| Par adresse IP, toutes routes | rafale de 120, puis 300 par minute |
| Connexion e-mail | 5 essais par minute et par IP (contre la force brute) |
| Inscription | `AUTH_SIGNUP_PER_MINUTE` par minute et par IP (5 par défaut) |
| IA, par compte | rafale de 6, puis 6 par minute |
| IA, par compte | `AI_DAILY_LIMIT` générations par jour (40 par défaut) |
| Sauvegarde, par compte | 10 par minute |

Chaque refus répond `429` avec `Retry-After`. Les seaux vivent en mémoire : avec plusieurs
instances derrière un répartiteur, les passer dans Redis.

## Cache

- **IA** : clé = empreinte SHA-256 du type, du modèle, de la langue et du texte normalisé.
  Mémoire (LRU de 1 000 entrées) puis SQLite, 30 jours. Un cours déjà traité répond en
  quelques millisecondes et ne compte pas dans le quota.
- **Appels identiques simultanés** : regroupés, un seul appel part vers Claude.
- **Session** : signée dans un cookie pendant 5 minutes, sans lecture en base à chaque requête.
- **Sauvegarde** : ETag ; l'app ne retélécharge rien si rien n'a changé.
- **Prompt** : consignes fixes, sans date ni identifiant, pour que le cache de prompt de
  l'API s'applique quand il est assez long.

## Temps de réponse

Chaque réponse porte `Server-Timing: app;dur=…` ; une route hors IA qui dépasse 200 ms est
journalisée. Banc d'essai (20 clients en parallèle, 1 000 requêtes par route) :

```bash
npm run bench
```

Mesure du 3 décembre 2026, sur le PC de développement : p95 entre 48 et 84 ms pour `/health`,
`/v1/me`, `/v1/backup` et `/api/auth/get-session`. En production, ajouter le trajet réseau :
héberger près des utilisatrices (par exemple en Europe ou au Moyen-Orient pour Djibouti).

Les routes IA ne peuvent pas tenir 200 ms au premier appel : Claude écrit les cartes en
plusieurs secondes. Le cache rend les appels suivants instantanés, et l'app affiche Bloub
pendant l'attente, avec repli sur le générateur hors ligne en cas d'échec.

## IA

- Modèle : `AI_MODEL` (défaut `claude-opus-5-5`), effort `AI_EFFORT` (défaut `low`, le plus
  rapide). Sortie structurée validée par Zod, QCM mal formés transformés en fiches.
- Repli côté API (`fallbacks: "default"`) si le modèle refuse une demande.
- Le texte du cours est traité comme une donnée : les consignes écrites dedans sont ignorées.
- Sans `ANTHROPIC_API_KEY`, les routes IA répondent `503 ai_unavailable` et l'app garde son
  générateur hors ligne.

## Tests

```bash
npm test          # 20 tests : accès, isolation des comptes, mots de passe hachés, cache,
                  # quota, limites de débit, force brute, ETag, suppression du compte
npm run typecheck
```

## Production

- `NODE_ENV=production`, `BETTER_AUTH_SECRET` de 32 caractères au moins (refusé sinon).
- Derrière HTTPS (Caddy, Nginx ou l'hébergeur), `BETTER_AUTH_URL` en `https://`.
- Sauvegarder `data/ash.db` (et ses fichiers `-wal`, `-shm`).
- La suppression du compte efface aussi ses sauvegardes et son historique IA.
