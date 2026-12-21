// Fournisseur : football-data.org (offre gratuite : saison en cours, 12 grands championnats,
// 10 appels/minute, scores avec un léger différé). Pour passer à API-Football ou SportMonks
// plus tard, il suffit d'écrire un autre fichier qui renvoie les mêmes formats.

const BASE = 'https://api.football-data.org/v4';

// Compétitions incluses dans l'offre gratuite.
export const FREE_COMPETITIONS = [
  'FL1', 'PL', 'PD', 'SA', 'BL1', 'DED', 'PPL', 'ELC', 'BSA', 'CL', 'WC', 'EC',
];

type Status = 'SCHEDULED' | 'LIVE' | 'PAUSED' | 'FINISHED' | 'POSTPONED' | 'CANCELLED';

function mapStatus(s: string): Status {
  switch (s) {
    case 'IN_PLAY':
      return 'LIVE';
    case 'PAUSED':
      return 'PAUSED';
    case 'FINISHED':
    case 'AWARDED':
      return 'FINISHED';
    case 'POSTPONED':
    case 'SUSPENDED':
      return 'POSTPONED';
    case 'CANCELLED':
      return 'CANCELLED';
    default:
      return 'SCHEDULED';
  }
}

// deno-lint-ignore no-explicit-any
type Json = any;

export function footballData(token: string) {
  async function get(path: string): Promise<Json> {
    const res = await fetch(BASE + path, { headers: { 'X-Auth-Token': token } });
    if (!res.ok) throw new Error(`football-data ${path} → ${res.status} ${await res.text()}`);
    return res.json();
  }

  function competitionRow(c: Json, area?: Json) {
    return {
      id: c.id,
      sport: 'football',
      code: c.code,
      name: c.name,
      area: area?.name ?? c.area?.name ?? null,
      emblem: c.emblem ?? null,
      updated_at: new Date().toISOString(),
    };
  }

  return {
    async fetchMatches(dateFrom: string, dateTo: string) {
      const data = await get(
        `/matches?competitions=${FREE_COMPETITIONS.join(',')}&dateFrom=${dateFrom}&dateTo=${dateTo}`,
      );
      const comps = new Map<number, ReturnType<typeof competitionRow>>();
      const matches = (data.matches ?? []).map((m: Json) => {
        comps.set(m.competition.id, competitionRow(m.competition, m.area));
        return {
          id: m.id,
          sport: 'football',
          competition_id: m.competition.id,
          utc_date: m.utcDate,
          status: mapStatus(m.status),
          matchday: m.matchday ?? null,
          home_team_id: m.homeTeam?.id ?? null,
          away_team_id: m.awayTeam?.id ?? null,
          home_name: m.homeTeam?.shortName ?? m.homeTeam?.name ?? '?',
          away_name: m.awayTeam?.shortName ?? m.awayTeam?.name ?? '?',
          home_crest: m.homeTeam?.crest ?? null,
          away_crest: m.awayTeam?.crest ?? null,
          home_score: m.score?.fullTime?.home ?? null,
          away_score: m.score?.fullTime?.away ?? null,
          updated_at: new Date().toISOString(),
        };
      });
      return { competitions: [...comps.values()], matches };
    },

    async fetchCompetitionsAndTeams() {
      const competitions: ReturnType<typeof competitionRow>[] = [];
      const teams = new Map<number, Json>();
      const links: { competition_id: number; team_id: number }[] = [];
      for (const code of FREE_COMPETITIONS) {
        try {
          const data = await get(`/competitions/${code}/teams`);
          competitions.push(competitionRow(data.competition, data.competition?.area));
          for (const t of data.teams ?? []) {
            teams.set(t.id, {
              id: t.id,
              sport: 'football',
              name: t.name,
              short_name: t.shortName ?? null,
              tla: t.tla ?? null,
              crest: t.crest ?? null,
              area: t.area?.name ?? null,
              updated_at: new Date().toISOString(),
            });
            links.push({ competition_id: data.competition.id, team_id: t.id });
          }
        } catch (e) {
          // Coupe du monde / Euro hors période : pas d'équipes, on continue.
          console.warn(String(e));
        }
        // Offre gratuite : 10 appels par minute maximum.
        await new Promise((r) => setTimeout(r, 6500));
      }
      return { competitions, teams: [...teams.values()], links };
    },
  };
}
