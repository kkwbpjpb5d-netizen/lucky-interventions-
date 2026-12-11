-- Tâches planifiées : à exécuter APRÈS avoir déployé la fonction sync-matches.
-- Remplacer VOTRE_PROJET (ex. abcdefghij) et VOTRE_CRON_SECRET (le même que dans les secrets).
create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Scores : toutes les 2 minutes (≈ 720 appels/jour, très en dessous de la limite gratuite).
select cron.schedule('sync-matches', '*/2 * * * *', $$
  select net.http_post(
    url := 'https://VOTRE_PROJET.supabase.co/functions/v1/sync-matches',
    headers := '{"Content-Type":"application/json","x-cron-secret":"VOTRE_CRON_SECRET"}'::jsonb,
    body := '{}'::jsonb,
    timeout_milliseconds := 30000
  );
$$);

-- Équipes : une fois par jour à 4h (UTC).
select cron.schedule('sync-teams', '0 4 * * *', $$
  select net.http_post(
    url := 'https://VOTRE_PROJET.supabase.co/functions/v1/sync-matches?teams=1',
    headers := '{"Content-Type":"application/json","x-cron-secret":"VOTRE_CRON_SECRET"}'::jsonb,
    body := '{}'::jsonb,
    timeout_milliseconds := 120000
  );
$$);
