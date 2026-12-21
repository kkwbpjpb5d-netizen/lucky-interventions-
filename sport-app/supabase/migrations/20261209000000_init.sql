-- Tribune : schéma initial (scores + comptes + chat de match)
-- À exécuter une fois dans Supabase > SQL Editor (ou `supabase db push`).

-- ───────────── Données sportives (écrites uniquement par la fonction sync-matches) ─────────────

create table if not exists public.competitions (
  id           integer primary key,
  sport        text not null default 'football',
  code         text,
  name         text not null,
  area         text,
  emblem       text,
  updated_at   timestamptz not null default now()
);

create table if not exists public.teams (
  id           integer primary key,
  sport        text not null default 'football',
  name         text not null,
  short_name   text,
  tla          text,
  crest        text,
  area         text,
  updated_at   timestamptz not null default now()
);

create table if not exists public.competition_teams (
  competition_id integer not null references public.competitions(id) on delete cascade,
  team_id        integer not null references public.teams(id) on delete cascade,
  primary key (competition_id, team_id)
);

create table if not exists public.matches (
  id              integer primary key,
  sport           text not null default 'football',
  competition_id  integer references public.competitions(id) on delete set null,
  utc_date        timestamptz not null,
  status          text not null,          -- SCHEDULED | LIVE | PAUSED | FINISHED | POSTPONED | CANCELLED
  matchday        integer,
  home_team_id    integer,
  away_team_id    integer,
  home_name       text not null,
  away_name       text not null,
  home_crest      text,
  away_crest      text,
  home_score      integer,
  away_score      integer,
  updated_at      timestamptz not null default now()
);
create index if not exists matches_utc_date_idx on public.matches (utc_date);
create index if not exists matches_home_idx on public.matches (home_team_id);
create index if not exists matches_away_idx on public.matches (away_team_id);

alter table public.competitions      enable row level security;
alter table public.teams             enable row level security;
alter table public.competition_teams enable row level security;
alter table public.matches           enable row level security;

-- Lecture publique, aucune écriture depuis l'app (la fonction serveur utilise la clé secrète).
create policy "lecture publique" on public.competitions      for select using (true);
create policy "lecture publique" on public.teams             for select using (true);
create policy "lecture publique" on public.competition_teams for select using (true);
create policy "lecture publique" on public.matches           for select using (true);

-- ───────────── Profils ─────────────

create table if not exists public.profiles (
  id                uuid primary key references auth.users(id) on delete cascade,
  username          text unique check (username ~ '^[A-Za-z0-9_.-]{3,20}$'),
  sports            text[] not null default '{football}',
  team_ids          integer[] not null default '{}',
  locale            text,
  accepted_terms_at timestamptz,
  created_at        timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "je lis mon profil"     on public.profiles for select using (auth.uid() = id);
create policy "je crée mon profil"    on public.profiles for insert with check (auth.uid() = id);
create policy "je modifie mon profil" on public.profiles for update using (auth.uid() = id);

-- Pseudo choisi à l'inscription (passé dans les métadonnées) → profil créé automatiquement.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, accepted_terms_at)
  values (new.id, nullif(new.raw_user_meta_data->>'username', ''), now())
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Suppression de compte depuis l'app (obligatoire pour l'App Store, règle 5.1.1(v)).
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- ───────────── Chat de match ─────────────

create table if not exists public.messages (
  id          bigint generated always as identity primary key,
  match_id    integer not null,
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  username    text not null default '',
  body        text not null check (char_length(btrim(body)) between 1 and 500),
  hidden      boolean not null default false,
  created_at  timestamptz not null default now()
);
create index if not exists messages_match_idx on public.messages (match_id, created_at desc);
alter table public.messages enable row level security;

create policy "lecture des messages visibles" on public.messages
  for select using (hidden = false);
create policy "un connecté écrit en son nom" on public.messages
  for insert to authenticated with check (user_id = auth.uid() and hidden = false);
create policy "je supprime mes messages" on public.messages
  for delete to authenticated using (user_id = auth.uid());

-- Pseudo recopié depuis le profil + anti-spam (5 messages max par 10 secondes).
create or replace function public.before_message_insert() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  uname text;
  recent int;
begin
  select username into uname from public.profiles where id = new.user_id;
  if uname is null then raise exception 'username_required'; end if;
  select count(*) into recent from public.messages
    where user_id = new.user_id and created_at > now() - interval '10 seconds';
  if recent >= 5 then raise exception 'slow_down'; end if;
  new.username := uname;
  new.body := btrim(new.body);
  return new;
end $$;

drop trigger if exists messages_before_insert on public.messages;
create trigger messages_before_insert before insert on public.messages
  for each row execute function public.before_message_insert();

-- Signalements : un message signalé par 3 personnes différentes est masqué automatiquement.
create table if not exists public.reports (
  message_id  bigint not null references public.messages(id) on delete cascade,
  reporter_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  reason      text,
  created_at  timestamptz not null default now(),
  primary key (message_id, reporter_id)
);
alter table public.reports enable row level security;
create policy "un connecté signale" on public.reports
  for insert to authenticated with check (reporter_id = auth.uid());

create or replace function public.after_report_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.reports where message_id = new.message_id) >= 3 then
    update public.messages set hidden = true where id = new.message_id;
  end if;
  return new;
end $$;

drop trigger if exists reports_after_insert on public.reports;
create trigger reports_after_insert after insert on public.reports
  for each row execute function public.after_report_insert();

-- Blocages : la personne bloquée disparaît de mon chat.
create table if not exists public.blocks (
  blocker_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  blocked_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id)
);
alter table public.blocks enable row level security;
create policy "je gère mes blocages" on public.blocks
  for all to authenticated using (blocker_id = auth.uid()) with check (blocker_id = auth.uid());

-- ───────────── Temps réel ─────────────
alter publication supabase_realtime add table public.matches;
alter publication supabase_realtime add table public.messages;
