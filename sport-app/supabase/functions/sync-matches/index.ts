// Fonction serveur Supabase : récupère les matchs chez le fournisseur de données
// et les range dans la base. L'app ne parle jamais au fournisseur directement :
// la clé reste secrète et un seul appel sert tous les utilisateurs.
//
//   POST /functions/v1/sync-matches            → matchs d'hier à J+7 (à lancer toutes les 2 min)
//   POST /functions/v1/sync-matches?teams=1    → compétitions + équipes (à lancer 1 fois par jour)
//
// Secrets à définir (Supabase > Edge Functions > Secrets) :
//   FOOTBALL_DATA_TOKEN   clé gratuite de football-data.org
//   CRON_SECRET           mot de passe partagé avec la tâche planifiée
import { createClient } from 'npm:@supabase/supabase-js@2';
import { footballData } from './providers/footballData.ts';

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  { auth: { persistSession: false } },
);

function isoDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

Deno.serve(async (req) => {
  const secret = Deno.env.get('CRON_SECRET');
  if (secret && req.headers.get('x-cron-secret') !== secret) {
    return new Response('forbidden', { status: 403 });
  }

  const url = new URL(req.url);
  const provider = footballData(Deno.env.get('FOOTBALL_DATA_TOKEN')!);

  try {
    if (url.searchParams.get('teams') === '1') {
      const { competitions, teams, links } = await provider.fetchCompetitionsAndTeams();
      await upsert('competitions', competitions);
      await upsert('teams', teams);
      await upsert('competition_teams', links, 'competition_id,team_id');
      return json({ competitions: competitions.length, teams: teams.length });
    }

    const from = new Date(Date.now() - 24 * 3600 * 1000);
    const to = new Date(Date.now() + 7 * 24 * 3600 * 1000);
    const { competitions, matches } = await provider.fetchMatches(isoDate(from), isoDate(to));
    await upsert('competitions', competitions);
    await upsert('matches', matches);
    return json({ matches: matches.length });
  } catch (e) {
    console.error(e);
    return json({ error: String(e) }, 500);
  }
});

async function upsert(table: string, rows: object[], onConflict = 'id') {
  if (!rows.length) return;
  const { error } = await supabase.from(table).upsert(rows, { onConflict });
  if (error) throw new Error(`${table}: ${error.message}`);
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}
