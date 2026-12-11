# Tribune : l'app des supporters (version 0.1)

Application iPhone (et Android) gratuite : scores de foot des grands championnats, choix de ses sports
et de ses équipes, comptes utilisateurs et chat des supporters sous chaque match. Six langues dès le départ
(français, anglais, espagnol, portugais, allemand, italien).

« Tribune » est un nom provisoire : il se change dans `app.json` (`name`).

## Ce qu'il y a dans cette version

| Écran | Ce qu'il fait |
|---|---|
| Bienvenue | Choix des sports (foot disponible, les autres marqués « Bientôt ») |
| Choix des équipes | Liste des championnats, on touche pour voir les équipes et on met une étoile |
| Matchs | Matchs d'hier, aujourd'hui, demain, rangés par championnat, scores mis à jour en direct |
| Mes équipes | Matchs en direct, à venir et résultats des équipes choisies |
| Match | Score + chat des supporters en temps réel (signaler, bloquer, supprimer son message) |
| Profil | Connexion / création de compte, langue, modifier ses choix, suppression du compte |

Tant que la base de données n'est pas branchée, l'app tourne en **mode démo** (bandeau orange,
données d'exemple, le chat marche en local). Ça permet de la voir tout de suite.

## Coûts pour démarrer

| Quoi | Prix | Obligatoire ? |
|---|---|---|
| Supabase (base de données, comptes, chat) | 0 € (offre gratuite) | Oui |
| football-data.org (scores) | 0 € (offre gratuite) | Oui |
| Expo / EAS (fabrique l'app iPhone dans le cloud, pas besoin de Mac) | 0 € (offre gratuite) | Oui |
| **Compte Apple Developer** | **99 $ par an** | Oui, pour publier sur l'App Store |
| Google Play (Android, plus tard) | 25 $ une seule fois | Non |

Limites de l'offre gratuite football-data.org : 12 compétitions (Ligue 1, Premier League, Liga, Serie A,
Bundesliga, Eredivisie, Liga Portugal, Championship, Brasileirão, Ligue des champions, Coupe du monde, Euro),
scores avec un léger différé. Pour la Ligue 2, le National, la Serie B/C et le vrai direct, il faudra une offre
payante (API-Football ou SportMonks) : le code est prévu pour changer de fournisseur en ajoutant un seul fichier
(`supabase/functions/sync-matches/providers/`). Avant de gagner de l'argent avec l'app, vérifier les conditions
d'utilisation commerciale du fournisseur de données.

## 1. Essayer l'app sur son iPhone (gratuit, il faut un ordinateur)

1. Installer [Node.js](https://nodejs.org) (version LTS) sur l'ordinateur, Mac ou PC.
2. Installer l'app **Expo Go** sur l'iPhone (App Store, gratuite).
3. Dans un terminal :
   ```sh
   cd sport-app
   npm install
   npx expo start
   ```
4. Scanner le QR code affiché avec l'appareil photo de l'iPhone. L'app s'ouvre dans Expo Go.

## 2. Brancher les vraies données (gratuit, environ 30 minutes)

1. **Supabase** : créer un compte et un projet sur [supabase.com](https://supabase.com) (offre Free).
2. Dans Supabase > **SQL Editor**, coller et exécuter le fichier
   `supabase/migrations/20261209000000_init.sql`.
3. **Clé football-data.org** : s'inscrire sur [football-data.org](https://www.football-data.org/client/register),
   la clé arrive par e-mail.
4. Dans Supabase > **Edge Functions** > **Secrets**, ajouter :
   - `FOOTBALL_DATA_TOKEN` = la clé reçue
   - `CRON_SECRET` = un mot de passe inventé (long, au hasard)
5. Déployer la fonction qui récupère les scores (depuis l'ordinateur) :
   ```sh
   npx supabase login
   npx supabase functions deploy sync-matches --project-ref VOTRE_PROJET
   ```
6. Dans **SQL Editor**, exécuter `supabase/cron.sql` après y avoir remplacé `VOTRE_PROJET` et
   `VOTRE_CRON_SECRET`. Les scores se mettent alors à jour toutes les 2 minutes, les équipes chaque nuit.
   Pour remplir les équipes tout de suite, lancer une fois dans SQL Editor la partie `sync-teams` à la main
   (le `select net.http_post(...)` de la deuxième tâche).
7. Copier `.env.example` en `.env.local` et y mettre l'URL et la clé publique du projet
   (Supabase > Project Settings > API). Relancer `npx expo start` : le bandeau « Mode démo » disparaît.
8. Conseillé pendant les tests : Supabase > Authentication > Sign In / Providers > Email, décocher
   « Confirm email ». L'offre gratuite n'envoie que quelques e-mails par heure ; pour le lancement, brancher un
   service d'e-mails (Resend, Brevo… offres gratuites) dans Authentication > SMTP.

## 3. Publier sur l'App Store, dans le monde entier

Pas besoin de Mac : Expo fabrique et envoie l'app depuis le cloud.

1. Créer le **compte Apple Developer** (99 $/an) sur [developer.apple.com](https://developer.apple.com/programs/).
   En particulier : quelques jours de validation, et un numéro D-U-N-S si on s'inscrit en tant que société.
2. Créer un compte gratuit sur [expo.dev](https://expo.dev).
3. Choisir un identifiant unique pour l'app dans `app.json` (`ios.bundleIdentifier`, par ex. `com.votrenom.tribune`).
4. Mettre les clés Supabase dans Expo (pour que l'app publiée les ait) :
   ```sh
   npx eas-cli@latest login
   npx eas-cli@latest env:set --name EXPO_PUBLIC_SUPABASE_URL --value https://xxx.supabase.co --environment production --visibility plaintext
   npx eas-cli@latest env:set --name EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY --value sb_publishable_xxx --environment production --visibility plaintext
   ```
5. Fabriquer l'app et l'envoyer à Apple :
   ```sh
   npx eas-cli@latest build --platform ios --profile production --auto-submit
   ```
   EAS demande de se connecter avec le compte Apple et crée les certificats tout seul.
6. Dans [App Store Connect](https://appstoreconnect.apple.com) :
   - **TestFlight** : installer l'app sur son iPhone et la faire tester à des amis (jusqu'à 10 000 testeurs).
   - **Tarifs et disponibilité** : Gratuit, cocher **tous les pays et régions** (175).
   - **Confidentialité** : une page web de politique de confidentialité est obligatoire (adresse e-mail et
     pseudo collectés). Une page Notion ou Google Sites publique suffit au début.
   - **Classification par âge** : l'app contient du contenu créé par les utilisateurs (chat).
   - **Infos pour la vérification Apple** : donner un compte de test (e-mail + mot de passe) qui fonctionne.
   - Fiche en plusieurs langues (titre, description, captures) : ajouter les langues visées.
7. Envoyer en vérification. Apple répond en général en 1 à 3 jours.

Ce qu'Apple exige pour une app avec chat, déjà fait dans le code : règles acceptées à l'inscription,
bouton signaler, bouton bloquer, masquage automatique d'un message signalé 3 fois, suppression du compte
depuis l'app.

## Organisation du code

```
sport-app/
  app.json                  nom, icône, identifiant de l'app
  eas.json                  réglages de fabrication EAS
  src/app/                  les écrans (un fichier = un écran)
  src/lib/api.ts            lecture des matchs, chat, compte
  src/lib/demo.ts           données du mode démo
  src/locales/              les traductions (ajouter une langue = ajouter un fichier)
  supabase/migrations/      la base de données
  supabase/functions/       la récupération des scores (côté serveur)
  supabase/cron.sql         les tâches planifiées
```

Commandes utiles : `npm run typecheck` (vérifie le code), `npx expo start` (lance l'app).
