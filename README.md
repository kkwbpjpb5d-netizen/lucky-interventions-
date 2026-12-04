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

## Envoi automatique par mail

Chaque bon envoyé au bureau part par mail avec son PDF, ses photos, ses pages scannées et ses tickets. Chaque nouveau ticket part aussi par mail avec sa photo. L'adresse de réception se règle dans l'application (Réglages → Mail).

Mise en place, une seule fois :

1. Créer un compte gratuit sur resend.com **avec l'adresse qui doit recevoir les mails** (exploitation@lucky-installations.fr). Tant que le domaine n'est pas vérifié chez Resend, les mails ne peuvent partir que vers cette adresse.
2. Dans Resend : API Keys → Create API Key (permission « Sending access »). Copier la clé, qui commence par `re_`.
3. Dans Supabase : Edge Functions → Secrets → ajouter `RESEND_API_KEY` avec cette clé.
4. Dans Supabase : Edge Functions → Deploy a new function → Via Editor. Nom : `envoyer`. Remplacer tout le code par le contenu de `supabase/functions/envoyer/index.ts`, puis Deploy.
5. Dans l'application, compte bureau : Réglages → Mail → mettre l'adresse, puis « Envoyer un mail d'essai ».

Plus tard, pour envoyer depuis une adresse @lucky-installations.fr et vers d'autres adresses : vérifier le domaine dans Resend (Domains), puis ajouter le secret `MAIL_FROM`, par exemple `Lucky Installations <rapports@lucky-installations.fr>`.
