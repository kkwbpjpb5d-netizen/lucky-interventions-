-- Lucky Interventions : base de données
-- À coller une seule fois dans Supabase → SQL Editor → Run.
-- Comptes : un par personne, créés à la main dans Authentication → Users (adresse mail + mot de passe,
-- « Auto Confirm User » coché). Le prénom est deviné depuis l'adresse et se corrige ensuite dans
-- l'application (Réglages → Équipe). Pour désigner le compte du bureau, voir la toute fin de ce fichier.

-- ---------- Schéma privé (fonctions non exposées par l'API) ----------
create schema if not exists private;
grant usage on schema private to authenticated;

-- ---------- Profils (un par compte) ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null,
  role text not null default 'tech' check (role in ('tech', 'bureau')),
  created_at timestamptz not null default now()
);

-- Crée le profil automatiquement quand un compte est ajouté.
-- Le rôle "bureau" est donné seulement au compte « bureau » ; tous les autres sont techniciens.
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  local_part text := lower(split_part(new.email, '@', 1));
begin
  if position('+' in local_part) > 0 then
    local_part := split_part(local_part, '+', 2);
  end if;
  local_part := split_part(split_part(local_part, '.', 1), '_', 1);
  insert into public.profiles (id, name, role)
  values (
    new.id,
    initcap(local_part),
    case when local_part = 'bureau' then 'bureau' else 'tech' end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;
revoke all on function private.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- Profils des comptes déjà créés avant ce script
insert into public.profiles (id, name, role)
select u.id, initcap(x.n), case when x.n = 'bureau' then 'bureau' else 'tech' end
from auth.users u
cross join lateral (
  select case when position('+' in lower(split_part(u.email, '@', 1))) > 0
              then split_part(lower(split_part(u.email, '@', 1)), '+', 2)
              else split_part(split_part(lower(split_part(u.email, '@', 1)), '.', 1), '_', 1) end as n
) x
on conflict (id) do nothing;

-- Est-ce que la personne connectée est le bureau ?
create or replace function private.is_bureau()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'bureau'
  );
$$;
revoke all on function private.is_bureau() from public, anon;
grant execute on function private.is_bureau() to authenticated;

create or replace function private.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- ---------- Réglages (une seule ligne) ----------
create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  email text not null default '',
  z1 numeric(10,2) not null default 39,
  z2 numeric(10,2) not null default 49,
  z3 numeric(10,2) not null default 59,
  taux numeric(10,2) not null default 55,
  km numeric(10,2) not null default 0.6,
  tva numeric(5,2) not null default 20
);
insert into public.settings (id) values (1) on conflict (id) do nothing;

-- ---------- Clients ----------
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  rs text not null,
  adresse text not null default '',
  ville text not null default '',
  cp text not null default '',
  contact text not null default '',
  tel text not null default '',
  entrepot text not null default '',
  carte text not null default '',
  created_at timestamptz not null default now()
);
alter table public.clients add column if not exists email text not null default '';
alter table public.clients add column if not exists siret text not null default '';
alter table public.clients add column if not exists code text not null default '';
alter table public.clients add column if not exists note text not null default '';

-- ---------- Interventions (le programme) ----------
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients (id) on delete cascade,
  tech_id uuid references public.profiles (id) on delete set null,
  date date not null,
  time text not null default '',
  type text not null default 'Hors garantie' check (type in ('Devis', 'Garantie', 'Hors garantie')),
  defaut text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists jobs_tech_date_idx on public.jobs (tech_id, date);
create index if not exists jobs_date_idx on public.jobs (date);
create index if not exists jobs_client_idx on public.jobs (client_id);

-- ---------- Bons d'intervention ----------
create sequence if not exists public.bon_num_seq start 392;

create table if not exists public.bons (
  id uuid primary key default gen_random_uuid(),
  num bigint not null unique default nextval('public.bon_num_seq'),
  job_id uuid unique references public.jobs (id) on delete set null,
  client_id uuid references public.clients (id) on delete set null,
  tech_id uuid references public.profiles (id) on delete set null,
  status text not null default 'brouillon' check (status in ('brouillon', 'envoye', 'traite')),
  data jsonb not null default '{}'::jsonb,
  total_ttc numeric(12,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter sequence public.bon_num_seq owned by public.bons.num;
create index if not exists bons_tech_idx on public.bons (tech_id);
create index if not exists bons_client_idx on public.bons (client_id);

drop trigger if exists bons_touch on public.bons;
create trigger bons_touch before update on public.bons
  for each row execute function private.touch_updated_at();

-- ---------- Photos chez les clients ----------
create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients (id) on delete cascade,
  bon_id uuid references public.bons (id) on delete set null,
  path text not null,
  taken_by uuid default auth.uid() references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists photos_client_idx on public.photos (client_id);
create index if not exists photos_bon_idx on public.photos (bon_id);
create index if not exists photos_taken_by_idx on public.photos (taken_by);

-- ---------- Tickets d'essence ----------
create table if not exists public.tickets (
  id uuid primary key default gen_random_uuid(),
  tech_id uuid not null references public.profiles (id) on delete cascade,
  date date not null,
  montant numeric(10,2) not null check (montant >= 0),
  litres numeric(10,2) not null check (litres >= 0),
  station text not null default '',
  immat text not null default '',
  km text not null default '',
  path text not null default '',
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now()
);
create index if not exists tickets_tech_date_idx on public.tickets (tech_id, date);
create index if not exists tickets_date_idx on public.tickets (date);

-- ---------- Ajouts : dépenses par catégorie, bons papier scannés, budget par technicien ----------
alter table public.tickets add column if not exists category text not null default 'Carburant';
alter table public.tickets alter column litres set default 0;
do $$ begin
  alter table public.tickets add constraint tickets_category_check
    check (category in ('Carburant', 'Pièces / matériel', 'Péage / parking', 'Repas', 'Outillage', 'Autre'));
exception when duplicate_object then null; end $$;
alter table public.photos add column if not exists kind text not null default 'photo';
do $$ begin
  alter table public.photos add constraint photos_kind_check check (kind in ('photo', 'scan'));
exception when duplicate_object then null; end $$;
alter table public.profiles add column if not exists budget numeric(10,2) check (budget is null or budget >= 0);

-- Date d'envoi des rapports, et tickets rattachés à un rapport
alter table public.bons add column if not exists sent_at timestamptz;
alter table public.tickets add column if not exists bon_id uuid references public.bons (id) on delete set null;
create index if not exists tickets_bon_idx on public.tickets (bon_id);
update public.bons set sent_at = updated_at where sent_at is null and status <> 'brouillon';

-- Date d'envoi par mail (notée par la fonction « envoyer »)
alter table public.bons add column if not exists mailed_at timestamptz;
alter table public.tickets add column if not exists mailed_at timestamptz;

-- ---------- Accès à l'API : seulement les personnes connectées ----------
revoke all on public.profiles, public.settings, public.clients, public.jobs, public.bons, public.photos, public.tickets from anon;
grant select, insert, update, delete on public.profiles, public.settings, public.clients, public.jobs, public.bons, public.photos, public.tickets to authenticated;
revoke all on sequence public.bon_num_seq from anon;
grant usage, select on sequence public.bon_num_seq to authenticated;

alter table public.profiles enable row level security;
alter table public.settings enable row level security;
alter table public.clients  enable row level security;
alter table public.jobs     enable row level security;
alter table public.bons     enable row level security;
alter table public.photos   enable row level security;
alter table public.tickets  enable row level security;

-- Profils : toute l'équipe voit les noms ; seul le bureau modifie
drop policy if exists "profiles_select" on public.profiles;
create policy "profiles_select" on public.profiles for select to authenticated using (true);
drop policy if exists "profiles_update" on public.profiles;
create policy "profiles_update" on public.profiles for update to authenticated
  using ((select private.is_bureau())) with check ((select private.is_bureau()));

-- Réglages : tout le monde lit (tarifs pour calculer les bons) ; seul le bureau modifie
drop policy if exists "settings_select" on public.settings;
create policy "settings_select" on public.settings for select to authenticated using (true);
drop policy if exists "settings_update" on public.settings;
create policy "settings_update" on public.settings for update to authenticated
  using ((select private.is_bureau())) with check ((select private.is_bureau()));

-- Clients : fichier commun à toute l'équipe ; seul le bureau supprime
drop policy if exists "clients_select" on public.clients;
create policy "clients_select" on public.clients for select to authenticated using (true);
drop policy if exists "clients_insert" on public.clients;
create policy "clients_insert" on public.clients for insert to authenticated with check (true);
drop policy if exists "clients_update" on public.clients;
create policy "clients_update" on public.clients for update to authenticated using (true) with check (true);
drop policy if exists "clients_delete" on public.clients;
create policy "clients_delete" on public.clients for delete to authenticated using ((select private.is_bureau()));

-- Programme : le bureau gère tout ; chaque technicien voit seulement ses interventions
drop policy if exists "jobs_select" on public.jobs;
create policy "jobs_select" on public.jobs for select to authenticated
  using ((select private.is_bureau()) or tech_id = (select auth.uid()));
drop policy if exists "jobs_insert" on public.jobs;
create policy "jobs_insert" on public.jobs for insert to authenticated with check ((select private.is_bureau()));
drop policy if exists "jobs_update" on public.jobs;
create policy "jobs_update" on public.jobs for update to authenticated
  using ((select private.is_bureau())) with check ((select private.is_bureau()));
drop policy if exists "jobs_delete" on public.jobs;
create policy "jobs_delete" on public.jobs for delete to authenticated using ((select private.is_bureau()));

-- Bons : le bureau voit tout ; le technicien voit et remplit les siens tant qu'ils ne sont pas traités
drop policy if exists "bons_select" on public.bons;
create policy "bons_select" on public.bons for select to authenticated
  using ((select private.is_bureau()) or tech_id = (select auth.uid()));
drop policy if exists "bons_insert" on public.bons;
create policy "bons_insert" on public.bons for insert to authenticated
  with check ((select private.is_bureau()) or (tech_id = (select auth.uid()) and status in ('brouillon', 'envoye')));
drop policy if exists "bons_update" on public.bons;
create policy "bons_update" on public.bons for update to authenticated
  using ((select private.is_bureau()) or (tech_id = (select auth.uid()) and status <> 'traite'))
  with check ((select private.is_bureau()) or (tech_id = (select auth.uid()) and status in ('brouillon', 'envoye')));
drop policy if exists "bons_delete" on public.bons;
create policy "bons_delete" on public.bons for delete to authenticated using ((select private.is_bureau()));

-- Photos : visibles par l'équipe ; chacun ajoute les siennes ; le bureau supprime
drop policy if exists "photos_select" on public.photos;
create policy "photos_select" on public.photos for select to authenticated using (true);
drop policy if exists "photos_insert" on public.photos;
create policy "photos_insert" on public.photos for insert to authenticated
  with check (taken_by = (select auth.uid()));
drop policy if exists "photos_delete" on public.photos;
create policy "photos_delete" on public.photos for delete to authenticated using ((select private.is_bureau()));

-- Tickets : le bureau voit tout ; le technicien voit et ajoute les siens ; le bureau corrige et supprime
drop policy if exists "tickets_select" on public.tickets;
create policy "tickets_select" on public.tickets for select to authenticated
  using ((select private.is_bureau()) or tech_id = (select auth.uid()));
drop policy if exists "tickets_insert" on public.tickets;
create policy "tickets_insert" on public.tickets for insert to authenticated
  with check ((select private.is_bureau()) or tech_id = (select auth.uid()));
drop policy if exists "tickets_update" on public.tickets;
create policy "tickets_update" on public.tickets for update to authenticated
  using ((select private.is_bureau())) with check ((select private.is_bureau()));
drop policy if exists "tickets_delete" on public.tickets;
create policy "tickets_delete" on public.tickets for delete to authenticated using ((select private.is_bureau()));

-- ---------- Stockage des images (privé) ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', false, 10485760, array['image/jpeg', 'image/png', 'image/webp']),
       ('tickets', 'tickets', false, 10485760, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

-- Photos : rangées par client ; toute l'équipe voit et ajoute ; le bureau supprime
drop policy if exists "photos_files_select" on storage.objects;
create policy "photos_files_select" on storage.objects for select to authenticated
  using (bucket_id = 'photos');
drop policy if exists "photos_files_insert" on storage.objects;
create policy "photos_files_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos');
drop policy if exists "photos_files_delete" on storage.objects;
create policy "photos_files_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and (select private.is_bureau()));

-- Tickets : rangés dans un dossier par technicien (son identifiant)
drop policy if exists "tickets_files_select" on storage.objects;
create policy "tickets_files_select" on storage.objects for select to authenticated
  using (bucket_id = 'tickets' and ((select private.is_bureau()) or (storage.foldername(name))[1] = (select auth.uid())::text));
drop policy if exists "tickets_files_insert" on storage.objects;
create policy "tickets_files_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'tickets' and ((select private.is_bureau()) or (storage.foldername(name))[1] = (select auth.uid())::text));
drop policy if exists "tickets_files_delete" on storage.objects;
create policy "tickets_files_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'tickets' and (select private.is_bureau()));

-- ---------- Catalogue des produits ----------
-- Références et désignations : visibles par toute l'équipe.
create table if not exists public.catalogue (
  code text primary key check (code ~ '^[A-Za-z0-9._-]{1,20}$'),
  designation text not null,
  description text not null default '',
  unite text not null default 'U',
  tva numeric(5,2) not null default 20,
  actif boolean not null default true,
  created_at timestamptz not null default now()
);
-- Prix : table séparée, lisible et modifiable UNIQUEMENT par le bureau.
create table if not exists public.catalogue_prix (
  code text primary key references public.catalogue (code) on update cascade on delete cascade,
  prix_ht numeric(12,2),
  prix_achat numeric(12,2),
  updated_at timestamptz not null default now()
);
revoke all on public.catalogue, public.catalogue_prix from anon;
grant select, insert, update, delete on public.catalogue, public.catalogue_prix to authenticated;
alter table public.catalogue enable row level security;
alter table public.catalogue_prix enable row level security;
drop policy if exists "catalogue_select" on public.catalogue;
create policy "catalogue_select" on public.catalogue for select to authenticated using (true);
drop policy if exists "catalogue_write" on public.catalogue;
create policy "catalogue_write" on public.catalogue for all to authenticated
  using ((select private.is_bureau())) with check ((select private.is_bureau()));
drop policy if exists "catalogue_prix_bureau" on public.catalogue_prix;
create policy "catalogue_prix_bureau" on public.catalogue_prix for all to authenticated
  using ((select private.is_bureau())) with check ((select private.is_bureau()));

-- ---------- Compte du bureau ----------
-- Remplacez l'adresse ci-dessous par celle du compte du bureau, puis lancez ces deux lignes
-- (seules, en les sélectionnant) une fois que ce compte existe dans Authentication → Users.
-- update public.profiles set role = 'bureau', name = 'Bureau'
-- where id = (select id from auth.users where email = 'ADRESSE-DU-BUREAU@exemple.fr');

-- Entrepôts qui reçoivent le programme par mail : [{"nom":"Métro Mulhouse","email":"..."}]
alter table public.settings add column if not exists entrepots jsonb not null default '[]'::jsonb;
alter table public.jobs add column if not exists entrepot text not null default '';
-- Copies automatiques des mails de rapports, par type : {"metro":"a@x.fr, b@y.fr", ...}
alter table public.settings add column if not exists copies jsonb not null default '{}'::jsonb;
-- Tarifs par type de bon : {"metro":{"z1":..,"z2":..,"z3":..,"taux":66,"km":..},"lucky":{...}}
alter table public.settings add column if not exists tarifs jsonb not null default '{}'::jsonb;

-- Préfactures : lisibles et modifiables UNIQUEMENT par le bureau (les techniciens ne voient jamais les prix)
create table if not exists public.prefactures (
  bon_id uuid primary key references public.bons (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  status text not null default 'brouillon' check (status in ('brouillon', 'prete', 'exportee')),
  numero text not null default '',
  updated_at timestamptz not null default now()
);
revoke all on public.prefactures from anon;
grant select, insert, update, delete on public.prefactures to authenticated;
alter table public.prefactures enable row level security;
drop policy if exists "prefactures_bureau" on public.prefactures;
create policy "prefactures_bureau" on public.prefactures for all to authenticated
  using ((select private.is_bureau())) with check ((select private.is_bureau()));

-- Informations de facturation de l'entreprise (SIRET, TVA, IBAN…)
alter table public.settings add column if not exists societe jsonb not null default '{}'::jsonb;


-- Feuilles d'heures : une ligne par jour et par personne (le technicien, ou un intérimaire qui travaille avec lui)
create table if not exists public.heures (
  id uuid primary key default gen_random_uuid(),
  tech_id uuid not null references public.profiles (id) on delete cascade,
  date date not null,
  personne text not null default '' check (char_length(personne) <= 80),
  interim boolean not null default false,
  debut time,
  pause_debut time,
  pause_fin time,
  fin time,
  note text not null default '' check (char_length(note) <= 500),
  updated_at timestamptz not null default now(),
  unique (tech_id, date, personne)
);
create index if not exists heures_date_idx on public.heures (date);
revoke all on public.heures from anon;
grant select, insert, update, delete on public.heures to authenticated;
alter table public.heures enable row level security;
-- le technicien voit et remplit ses propres horaires (et ceux de son intérimaire) ; le bureau voit et corrige tout
drop policy if exists "heures_select" on public.heures;
create policy "heures_select" on public.heures for select to authenticated
  using ((select private.is_bureau()) or tech_id = (select auth.uid()));
drop policy if exists "heures_insert" on public.heures;
create policy "heures_insert" on public.heures for insert to authenticated
  with check ((select private.is_bureau()) or tech_id = (select auth.uid()));
drop policy if exists "heures_update" on public.heures;
create policy "heures_update" on public.heures for update to authenticated
  using ((select private.is_bureau()) or tech_id = (select auth.uid()))
  with check ((select private.is_bureau()) or tech_id = (select auth.uid()));
drop policy if exists "heures_delete" on public.heures;
create policy "heures_delete" on public.heures for delete to authenticated
  using ((select private.is_bureau()));

-- Photo du compteur kilométrique, obligatoire pour les tickets de carburant (anti-triche : plus de kilométrage tapé à la main)
alter table public.tickets add column if not exists compteur text not null default '';

-- ===== Factures du mois (bureau uniquement) =====
create table if not exists public.factures (
  id uuid primary key default gen_random_uuid(),
  kind text not null,
  periode text not null,
  groupe text not null default '',
  numero text not null default '',
  status text not null default 'brouillon' check (status in ('brouillon','prete','exportee')),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  unique (kind, periode, groupe)
);
revoke all on public.factures from anon;
grant select, insert, update, delete on public.factures to authenticated;
alter table public.factures enable row level security;
drop policy if exists "factures bureau" on public.factures;
create policy "factures bureau" on public.factures for all to authenticated
  using ((select private.is_bureau())) with check ((select private.is_bureau()));

-- ===== Historique d'un client (visible par toute l'équipe, sans aucun prix) =====
create or replace function public.client_historique(cid uuid)
returns table (date text, kind text, tech text, appareil text, defauts text, travaux text, pieces text, dossier text)
language sql stable security definer set search_path = ''
as $$
  select b.data->>'date',
         coalesce(b.data->>'kind','lucky'),
         p.name,
         concat_ws(' · ', nullif(b.data->'mat'->>'design',''), nullif(b.data->'mat'->>'marque','')),
         b.data->'mat'->>'defauts',
         b.data->'mat'->>'travaux',
         (select string_agg(x, ', ') from (
            select nullif(l->>'des','') x from jsonb_array_elements(case when jsonb_typeof(b.data->'lignes')='array' then b.data->'lignes' else '[]'::jsonb end) l
            union all
            select nullif(l->>'nom','') from jsonb_array_elements(case when jsonb_typeof(b.data->'liv'->'produits')='array' then b.data->'liv'->'produits' else '[]'::jsonb end) l
          ) s where x is not null),
         nullif(b.data->'metro'->>'dossier','')
  from public.bons b
  left join public.profiles p on p.id = b.tech_id
  where (select auth.uid()) is not null
    and b.client_id = cid and b.status <> 'brouillon'
  order by b.data->>'date' desc nulls last
  limit 10
$$;
revoke all on function public.client_historique(uuid) from public, anon;
grant execute on function public.client_historique(uuid) to authenticated;

-- Envoi automatique du rapport en PDF au client final
alter table public.settings add column if not exists envoi_client jsonb not null default '{}'::jsonb;
alter table public.bons add column if not exists client_mailed_at timestamptz;

-- Sauvegarde hebdomadaire (dimanche 2h17 UTC), 8 dernières gardées ; lecture réservée au bureau
create extension if not exists pg_cron;
create table if not exists private.sauvegardes (id bigserial primary key, created_at timestamptz not null default now(), auto boolean not null default true, data jsonb not null);
revoke all on private.sauvegardes from public, anon, authenticated;
create or replace function private.sauvegarder(p_auto boolean default true)
returns bigint language plpgsql security definer set search_path = '' as $$
declare d jsonb := '{}'::jsonb; t text; r jsonb; nid bigint;
begin
  foreach t in array array['profiles','settings','clients','jobs','bons','photos','tickets','catalogue','catalogue_prix','prefactures','heures','factures'] loop
    execute format('select coalesce(jsonb_agg(to_jsonb(x)), ''[]''::jsonb) from public.%I x', t) into r;
    d := d || jsonb_build_object(t, r);
  end loop;
  insert into private.sauvegardes(auto, data) values (p_auto, d) returning id into nid;
  delete from private.sauvegardes where id not in (select id from private.sauvegardes order by created_at desc limit 8);
  return nid;
end $$;
revoke all on function private.sauvegarder(boolean) from public, anon, authenticated;
create or replace function public.sauvegardes_liste() returns table(id bigint, created_at timestamptz, auto boolean, taille bigint)
language sql stable security definer set search_path = '' as $$
  select s.id, s.created_at, s.auto, pg_column_size(s.data)::bigint from private.sauvegardes s where private.is_bureau() order by s.created_at desc $$;
create or replace function public.sauvegarde_get(sid bigint) returns jsonb language sql stable security definer set search_path = '' as $$
  select s.data || jsonb_build_object('_date', s.created_at) from private.sauvegardes s where s.id = sid and private.is_bureau() $$;
create or replace function public.sauvegarde_maintenant() returns bigint language plpgsql security definer set search_path = '' as $$
begin if not private.is_bureau() then raise exception 'Réservé au bureau'; end if; return private.sauvegarder(false); end $$;
revoke all on function public.sauvegardes_liste(), public.sauvegarde_get(bigint), public.sauvegarde_maintenant() from public, anon;
grant execute on function public.sauvegardes_liste(), public.sauvegarde_get(bigint), public.sauvegarde_maintenant() to authenticated;
select cron.schedule('sauvegarde-hebdo', '17 2 * * 0', 'select private.sauvegarder(true)');

-- Rappel des heures à 16h (heure de Paris), lundi-vendredi : pg_cron appelle la fonction « rappel »
-- avec une clé tirée au hasard dans la base (jamais écrite ici).
create extension if not exists pg_net;
alter table public.settings add column if not exists rappel_heures boolean not null default true;
create table if not exists private.rappel_cle (id int primary key default 1 check (id = 1), cle text not null default encode(extensions.gen_random_bytes(24), 'hex'));
insert into private.rappel_cle (id) values (1) on conflict do nothing;
revoke all on private.rappel_cle from public, anon, authenticated;
create or replace function public.rappel_heures_liste(k text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare d date := (now() at time zone 'Europe/Paris')::date; r jsonb;
begin
  if k is null or k <> (select cle from private.rappel_cle where id = 1) then return null; end if;
  if not coalesce((select rappel_heures from public.settings where id = 1), true) then return '[]'::jsonb; end if;
  select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'name', p.name, 'email', u.email)), '[]'::jsonb) into r
  from public.profiles p join auth.users u on u.id = p.id
  where p.role = 'tech' and u.email is not null
    and (exists (select 1 from public.jobs j where j.tech_id = p.id and j.date = d)
         or exists (select 1 from public.bons b where b.tech_id = p.id and b.data->>'date' = d::text))
    and not exists (select 1 from public.heures h where h.tech_id = p.id and h.date = d and h.personne = '' and h.debut is not null and h.fin is not null);
  return r;
end $$;
revoke all on function public.rappel_heures_liste(text) from public, anon, authenticated;
grant execute on function public.rappel_heures_liste(text) to service_role;
create or replace function private.rappel_lancer() returns void language plpgsql security definer set search_path = '' as $$
begin
  if extract(hour from (now() at time zone 'Europe/Paris')) <> 16 then return; end if;
  perform net.http_post(url := 'https://kxmvwsskcajjcvylyyes.supabase.co/functions/v1/rappel',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-rappel', (select cle from private.rappel_cle where id = 1)), body := '{}'::jsonb);
end $$;
revoke all on function private.rappel_lancer() from public, anon, authenticated;
select cron.schedule('rappel-heures', '0 14,15 * * 1-5', 'select private.rappel_lancer()');

-- Copie automatique de tous les mails (Réglages → Mail)
alter table public.settings add column if not exists copie_globale text not null default 'exploitation@lucky-installations.fr';

-- Charges du mois (salaires des techniciens, véhicules, intérim) : réservé au bureau.
-- Les montants se saisissent dans l'application (Comptabilité → Rentabilité → Modifier les charges).
create table if not exists public.charges (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.charges enable row level security;
revoke all on public.charges from anon;
grant select, insert, update on public.charges to authenticated;
drop policy if exists charges_bureau_sel on public.charges;
drop policy if exists charges_bureau_ins on public.charges;
drop policy if exists charges_bureau_upd on public.charges;
create policy charges_bureau_sel on public.charges for select to authenticated using ((select private.is_bureau()));
create policy charges_bureau_ins on public.charges for insert to authenticated with check ((select private.is_bureau()));
create policy charges_bureau_upd on public.charges for update to authenticated using ((select private.is_bureau())) with check ((select private.is_bureau()));

-- ---------- Pièces jointes des interventions (bordereaux) ----------
alter table public.jobs add column if not exists pj jsonb not null default '[]'::jsonb;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('pj', 'pj', false, 20971520, array['application/pdf','image/jpeg','image/png','image/webp','image/heic','image/heif'])
on conflict (id) do nothing;
drop policy if exists "pj_files_select" on storage.objects;
create policy "pj_files_select" on storage.objects for select to authenticated
  using (bucket_id = 'pj' and ((select private.is_bureau()) or exists (select 1 from public.jobs j where j.id::text = (storage.foldername(name))[1] and j.tech_id = (select auth.uid()))));
drop policy if exists "pj_files_insert" on storage.objects;
create policy "pj_files_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'pj' and (select private.is_bureau()));
drop policy if exists "pj_files_delete" on storage.objects;
create policy "pj_files_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'pj' and (select private.is_bureau()));

-- Plusieurs techniciens sur le même programme
alter table public.jobs add column if not exists equipe jsonb not null default '[]'::jsonb;

-- Type de rapport prévu et date du SMS envoyé au client
alter table public.jobs add column if not exists kind text not null default '';
alter table public.jobs add column if not exists sms_at timestamptz;
alter table public.tickets add column if not exists kmc integer;

-- Notifications sur le téléphone : rappel des heures à 19h30 (heure de Paris), tous les jours travaillés.
-- Les clés de notification (VAPID) sont créées par la fonction « rappel » et gardées dans la base (jamais écrites ici).
create table if not exists public.push_subs (
  endpoint text primary key,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  sub jsonb not null,
  ua text,
  created_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;
create policy push_subs_sel on public.push_subs for select to authenticated using (user_id = (select auth.uid()) or (select private.is_bureau()));
create policy push_subs_ins on public.push_subs for insert to authenticated with check (user_id = (select auth.uid()));
create policy push_subs_upd on public.push_subs for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy push_subs_del on public.push_subs for delete to authenticated using (user_id = (select auth.uid()));
create index if not exists push_subs_user on public.push_subs(user_id);
grant select, insert, update, delete on public.push_subs to authenticated, service_role;
create table if not exists private.vapid (id int primary key default 1 check (id = 1), pub text not null, priv text not null);
revoke all on private.vapid from public, anon, authenticated;
create or replace function public.vapid_pub() returns text language sql stable security definer set search_path = '' as $$ select pub from private.vapid where id = 1 $$;
revoke all on function public.vapid_pub() from public, anon;
grant execute on function public.vapid_pub() to authenticated;
create or replace function public.vapid_get(k text) returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if k is null or k <> (select cle from private.rappel_cle where id = 1) then return null; end if;
  return (select jsonb_build_object('pub', pub, 'priv', priv) from private.vapid where id = 1);
end $$;
create or replace function public.vapid_set(k text, p text, s text) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if k is null or k <> (select cle from private.rappel_cle where id = 1) then return false; end if;
  insert into private.vapid (id, pub, priv) values (1, p, s) on conflict (id) do nothing;
  return true;
end $$;
revoke all on function public.vapid_get(text), public.vapid_set(text, text, text) from public, anon, authenticated;
grant execute on function public.vapid_get(text), public.vapid_set(text, text, text) to service_role;
create or replace function private.rappel_push_lancer(force boolean default false) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not force and to_char(now() at time zone 'Europe/Paris', 'HH24') <> '19' then return; end if;
  perform net.http_post(url := 'https://kxmvwsskcajjcvylyyes.supabase.co/functions/v1/rappel',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-rappel', (select cle from private.rappel_cle where id = 1)),
    body := jsonb_build_object('mode', case when force then 'init' else 'push' end));
end $$;
revoke all on function private.rappel_push_lancer(boolean) from public, anon, authenticated;
select cron.schedule('rappel-heures-notif', '30 17,18 * * *', 'select private.rappel_push_lancer()');

-- Rapports oubliés (notification à 19h30) : interventions des 7 derniers jours sans rapport envoyé (en équipe, un seul rapport suffit)
create or replace function public.rappel_rapports_liste(k text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare d date := (now() at time zone 'Europe/Paris')::date; r jsonb;
begin
  if k is null or k <> (select cle from private.rappel_cle where id = 1) then return null; end if;
  if not coalesce((select rappel_heures from public.settings where id = 1), true) then return '[]'::jsonb; end if;
  with oubli as (
    select j.tech_id, j.date, c.rs
    from public.jobs j join public.clients c on c.id = j.client_id
    join public.profiles p on p.id = j.tech_id and p.role = 'tech'
    where j.date between d - 6 and d
      and not exists (select 1 from public.bons b where b.job_id = j.id and b.status in ('envoye', 'traite'))
      and not exists (select 1 from public.jobs j2 join public.bons b2 on b2.job_id = j2.id and b2.status in ('envoye', 'traite')
                      where j2.id <> j.id and j2.client_id = j.client_id and j2.date = j.date and j2.equipe ? j.tech_id::text)
  )
  select coalesce(jsonb_agg(x), '[]'::jsonb) into r from (
    select o.tech_id as id, p.name, jsonb_agg(jsonb_build_object('date', o.date, 'rs', o.rs) order by o.date) as jobs
    from oubli o join public.profiles p on p.id = o.tech_id group by o.tech_id, p.name) x;
  return r;
end $$;
revoke all on function public.rappel_rapports_liste(text) from public, anon, authenticated;
grant execute on function public.rappel_rapports_liste(text) to service_role;

-- Notification « programme envoyé » (fonction « notif », réservée au bureau)
create or replace function public.vapid_admin() returns jsonb language sql stable security definer set search_path = '' as $$ select jsonb_build_object('pub', pub, 'priv', priv) from private.vapid where id = 1 $$;
revoke all on function public.vapid_admin() from public, anon, authenticated;
grant execute on function public.vapid_admin() to service_role;

-- Droits du serveur (fonctions « envoyer », « rappel », « notif ») : lecture et mise à jour des tables
grant usage on schema public to service_role;
grant select, insert, update, delete on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;
alter default privileges in schema public grant select, insert, update, delete on tables to service_role;
alter default privileges in schema public grant usage, select on sequences to service_role;

-- ========= Téléphone des techniciens (onglet « Mon compte ») =========
alter table public.profiles add column if not exists tel text check (tel is null or char_length(tel) <= 30);
-- chaque compte peut enregistrer son propre numéro (et seulement le sien)
create or replace function public.set_mon_tel(t text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare v text := nullif(btrim(coalesce(t, '')), '');
begin
  if auth.uid() is null then raise exception 'Non connecté'; end if;
  if v is not null and v !~ '^[0-9+ .()-]{6,30}$' then raise exception 'Numéro de téléphone invalide'; end if;
  update public.profiles set tel = v where id = auth.uid();
end $$;
revoke all on function public.set_mon_tel(text) from public, anon;
grant execute on function public.set_mon_tel(text) to authenticated;

-- ---------- BL (bons de livraison) scannés par les techniciens ----------
-- photos rangées dans le bucket « tickets », dans le dossier du technicien
create table if not exists public.bls (
  id uuid primary key default gen_random_uuid(),
  tech_id uuid not null references public.profiles (id) on delete cascade,
  date date not null default current_date,
  fournisseur text not null default '' check (char_length(fournisseur) <= 80),
  numero text not null default '' check (char_length(numero) <= 40),
  note text not null default '' check (char_length(note) <= 500),
  pages text[] not null default '{}' check (cardinality(pages) <= 20),
  mailed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists bls_tech_date_idx on public.bls (tech_id, date);
create index if not exists bls_date_idx on public.bls (date);
alter table public.bls enable row level security;
drop policy if exists "bls_select" on public.bls;
create policy "bls_select" on public.bls for select to authenticated
  using ((select private.is_bureau()) or tech_id = (select auth.uid()));
drop policy if exists "bls_insert" on public.bls;
create policy "bls_insert" on public.bls for insert to authenticated
  with check ((select private.is_bureau()) or tech_id = (select auth.uid()));
drop policy if exists "bls_update" on public.bls;
create policy "bls_update" on public.bls for update to authenticated
  using ((select private.is_bureau())) with check ((select private.is_bureau()));
drop policy if exists "bls_delete" on public.bls;
create policy "bls_delete" on public.bls for delete to authenticated using ((select private.is_bureau()));
grant select, insert, update, delete on public.bls to authenticated, service_role;

-- ========= Chantiers sur plusieurs jours, et notification la veille à 19h =========
-- date_fin : dernier jour d'un chantier qui dure plusieurs jours (vide = un seul jour)
alter table public.jobs add column if not exists date_fin date;
do $$ begin
  alter table public.jobs add constraint jobs_date_fin_check check (date_fin is null or date_fin >= date);
exception when duplicate_object then null; end $$;

create or replace function public.rappel_heures_liste(k text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare d date := (now() at time zone 'Europe/Paris')::date; r jsonb;
begin
  if k is null or k <> (select cle from private.rappel_cle where id = 1) then return null; end if;
  if not coalesce((select rappel_heures from public.settings where id = 1), true) then return '[]'::jsonb; end if;
  select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'name', p.name, 'email', u.email)), '[]'::jsonb) into r
  from public.profiles p join auth.users u on u.id = p.id
  where p.role = 'tech' and u.email is not null
    and (exists (select 1 from public.jobs j where j.tech_id = p.id and j.date <= d and coalesce(j.date_fin, j.date) >= d)
         or exists (select 1 from public.bons b where b.tech_id = p.id and b.data->>'date' = d::text))
    and not exists (select 1 from public.heures h where h.tech_id = p.id and h.date = d and h.personne = '' and h.debut is not null and h.fin is not null);
  return r;
end $$;

create or replace function public.rappel_rapports_liste(k text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare d date := (now() at time zone 'Europe/Paris')::date; r jsonb;
begin
  if k is null or k <> (select cle from private.rappel_cle where id = 1) then return null; end if;
  if not coalesce((select rappel_heures from public.settings where id = 1), true) then return '[]'::jsonb; end if;
  with oubli as (
    select j.tech_id, coalesce(j.date_fin, j.date) as date, c.rs
    from public.jobs j join public.clients c on c.id = j.client_id
    join public.profiles p on p.id = j.tech_id and p.role = 'tech'
    where coalesce(j.date_fin, j.date) between d - 6 and d
      and not exists (select 1 from public.bons b where b.job_id = j.id and b.status in ('envoye', 'traite'))
      and not exists (select 1 from public.jobs j2 join public.bons b2 on b2.job_id = j2.id and b2.status in ('envoye', 'traite')
                      where j2.id <> j.id and j2.client_id = j.client_id and j2.date = j.date and j2.equipe ? j.tech_id::text)
  )
  select coalesce(jsonb_agg(x), '[]'::jsonb) into r from (
    select o.tech_id as id, p.name, jsonb_agg(jsonb_build_object('date', o.date, 'rs', o.rs) order by o.date) as jobs
    from oubli o join public.profiles p on p.id = o.tech_id group by o.tech_id, p.name) x;
  return r;
end $$;

-- Interventions du lendemain, par technicien (notification à 19h la veille)
create or replace function public.rappel_demain_liste(k text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare d date := (now() at time zone 'Europe/Paris')::date + 1; r jsonb;
begin
  if k is null or k <> (select cle from private.rappel_cle where id = 1) then return null; end if;
  select coalesce(jsonb_agg(x), '[]'::jsonb) into r from (
    select p.id, p.name, d as date,
      jsonb_agg(jsonb_build_object('time', j.time, 'rs', c.rs, 'ville', c.ville, 'fin', j.date_fin, 'debut', j.date) order by j.time) as jobs
    from public.jobs j join public.profiles p on p.id = j.tech_id and p.role = 'tech'
    left join public.clients c on c.id = j.client_id
    where j.date <= d and coalesce(j.date_fin, j.date) >= d
    group by p.id, p.name) x;
  return r;
end $$;
revoke all on function public.rappel_demain_liste(text) from public, anon, authenticated;
grant execute on function public.rappel_demain_liste(text) to service_role;
create or replace function private.rappel_demain_lancer() returns void language plpgsql security definer set search_path = '' as $$
begin
  if to_char(now() at time zone 'Europe/Paris', 'HH24') <> '19' then return; end if;
  perform net.http_post(url := 'https://kxmvwsskcajjcvylyyes.supabase.co/functions/v1/rappel',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-rappel', (select cle from private.rappel_cle where id = 1)),
    body := jsonb_build_object('mode', 'demain'));
end $$;
revoke all on function private.rappel_demain_lancer() from public, anon, authenticated;
select cron.schedule('programme-demain-notif', '0 17,18 * * *', 'select private.rappel_demain_lancer()');

-- ========= RDV à planifier : interventions demandées sans jour fixé (hors agenda, sans technicien) =========
alter table public.jobs add column if not exists planif boolean not null default false;
create index if not exists jobs_planif_idx on public.jobs (planif) where planif;

-- ---------- Tickets : catégorie « Achat BE » (achat pour un chantier) avec le numéro du BE ----------
alter table public.tickets drop constraint if exists tickets_category_check;
alter table public.tickets add constraint tickets_category_check
  check (category in ('Carburant', 'Pièces / matériel', 'Péage / parking', 'Repas', 'Outillage', 'Achat BE', 'Autre'));
alter table public.tickets add column if not exists be text not null default '' check (char_length(be) <= 60);

-- ========= « J'arrive » enregistré (heure d'arrivée prévue) et messages bureau ↔ technicien =========
alter table public.jobs add column if not exists eta timestamptz;
create or replace function public.jarrive(p_job uuid, p_min int)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_min is null or p_min < 0 or p_min > 600 then raise exception 'temps de route invalide'; end if;
  update public.jobs set sms_at = now(), eta = now() + make_interval(mins => p_min)
   where id = p_job and (tech_id = (select auth.uid()) or (select private.is_bureau()));
end $$;
revoke all on function public.jarrive(uuid, int) from public, anon;
grant execute on function public.jarrive(uuid, int) to authenticated;

create table if not exists public.job_notes (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs (id) on delete cascade,
  author_id uuid references public.profiles (id) on delete set null default auth.uid(),
  text text not null check (char_length(text) between 1 and 2000),
  piece boolean not null default false,
  fait boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists job_notes_job_idx on public.job_notes (job_id, created_at);
alter table public.job_notes enable row level security;
grant select, insert, update, delete on public.job_notes to authenticated;
drop policy if exists "job_notes_select" on public.job_notes;
create policy "job_notes_select" on public.job_notes for select to authenticated
  using ((select private.is_bureau()) or exists (select 1 from public.jobs j where j.id = job_id and j.tech_id = (select auth.uid())));
drop policy if exists "job_notes_insert" on public.job_notes;
create policy "job_notes_insert" on public.job_notes for insert to authenticated
  with check (author_id = (select auth.uid()) and ((select private.is_bureau()) or exists (select 1 from public.jobs j where j.id = job_id and j.tech_id = (select auth.uid()))));
drop policy if exists "job_notes_update" on public.job_notes;
create policy "job_notes_update" on public.job_notes for update to authenticated
  using ((select private.is_bureau())) with check ((select private.is_bureau()));
drop policy if exists "job_notes_delete" on public.job_notes;
create policy "job_notes_delete" on public.job_notes for delete to authenticated
  using ((select private.is_bureau()) or author_id = (select auth.uid()));

-- client de passage : saisi dans une intervention, jamais montré dans la liste des clients
alter table public.clients add column if not exists passage boolean not null default false;
