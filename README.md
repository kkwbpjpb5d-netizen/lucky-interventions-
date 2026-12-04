# Lucky Interventions

Application de gestion des interventions de Lucky Installations, utilisable sur téléphone et ordinateur.

- **Programme** : le bureau planifie les interventions de chaque technicien ; chaque technicien voit son programme du jour.
- **Bons d'intervention** : remplis en ligne (photos, signatures du client et du technicien, totaux HT/TVA/TTC) ou scannés depuis le bon papier, puis envoyés au bureau.
- **Clients** : fiches, photos prises sur place, historique des bons.
- **Dépenses** : tickets de la carte entreprise (carburant, pièces, péage…) scannés ; chaque technicien voit ce qu'il a dépensé ce mois-ci et son budget ; le bureau voit toute l'équipe.

## Comptes

- Compte **bureau** : voit et gère tout.
- Un compte par **technicien** : ne voit que ses interventions, ses bons et ses dépenses.

Les comptes se créent dans Supabase → Authentication → Users → Add user, en cochant « Auto Confirm User », avec l'adresse définie dans `config.js` (`LUCKY_LOGIN`), par exemple `contact+kevin@monentreprise.fr`. Les inscriptions libres doivent rester désactivées (Authentication → Sign In / Providers).

## Fichiers

- `index.html`, `app.js` : l'application.
- `config.js` : clé publique Supabase et modèle d'adresse de connexion.
- `supabase/schema.sql` : base de données et règles d'accès, à coller dans Supabase → SQL Editor → Run (peut être relancé sans risque).
- `supabase.js` : bibliothèque Supabase (supabase-js 2.119.2, licence MIT dans `supabase.LICENSE`).
