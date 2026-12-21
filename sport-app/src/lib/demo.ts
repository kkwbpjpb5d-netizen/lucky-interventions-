// Données d'exemple utilisées tant que la base Supabase n'est pas branchée,
// pour pouvoir essayer l'app tout de suite.
import type { Competition, Match, Message, Team } from './types';

export const demoCompetitions: Competition[] = [
  { id: 2015, sport: 'football', code: 'FL1', name: 'Ligue 1', area: 'France', emblem: null },
  { id: 2021, sport: 'football', code: 'PL', name: 'Premier League', area: 'England', emblem: null },
  { id: 2014, sport: 'football', code: 'PD', name: 'LaLiga', area: 'Spain', emblem: null },
  { id: 2019, sport: 'football', code: 'SA', name: 'Serie A', area: 'Italy', emblem: null },
];

const teamsByComp: Record<number, string[]> = {
  2015: ['Paris SG', 'Marseille', 'Lyon', 'Lille', 'Monaco', 'Lens', 'Nice', 'Rennes'],
  2021: ['Arsenal', 'Liverpool', 'Man City', 'Chelsea', 'Man United', 'Tottenham'],
  2014: ['Real Madrid', 'Barcelona', 'Atlético', 'Sevilla', 'Real Sociedad', 'Betis'],
  2019: ['Inter', 'Milan', 'Juventus', 'Napoli', 'Roma', 'Lazio'],
};

export const demoTeams: (Team & { competition_id: number })[] = Object.entries(teamsByComp).flatMap(
  ([compId, names], ci) =>
    names.map((name, i) => ({
      id: (ci + 1) * 100 + i,
      name,
      short_name: name,
      crest: null,
      area: null,
      competition_id: Number(compId),
    })),
);

function buildMatches(): Match[] {
  const out: Match[] = [];
  const now = Date.now();
  let id = 1;
  for (let dayOffset = -1; dayOffset <= 3; dayOffset++) {
    demoCompetitions.forEach((c, ci) => {
      const teams = demoTeams.filter((t) => t.competition_id === c.id);
      for (let k = 0; k + 1 < teams.length && k < 4; k += 2) {
        const rot = (dayOffset + 1 + ci) % teams.length;
        const home = teams[(k + rot) % teams.length];
        const away = teams[(k + 1 + rot) % teams.length];
        const d = new Date(now + dayOffset * 86400000);
        d.setHours(dayOffset === 0 && k === 0 ? new Date().getHours() : 17 + k + (ci % 2), 0, 0, 0);
        if (dayOffset === 0 && k === 0) d.setMinutes(new Date().getMinutes() - 35);
        const live = dayOffset === 0 && k === 0;
        const finished = dayOffset < 0 || d.getTime() + 2 * 3600000 < now;
        out.push({
          id: id++,
          sport: 'football',
          competition_id: c.id,
          utc_date: d.toISOString(),
          status: live ? (ci === 1 ? 'PAUSED' : 'LIVE') : finished ? 'FINISHED' : 'SCHEDULED',
          matchday: 15,
          home_team_id: home.id,
          away_team_id: away.id,
          home_name: home.name,
          away_name: away.name,
          home_crest: null,
          away_crest: null,
          home_score: live || finished ? (id * 7) % 4 : null,
          away_score: live || finished ? (id * 3) % 3 : null,
        });
      }
    });
  }
  return out;
}

export const demoMatches = buildMatches();

const seed = [
  ['Kopiste13', 'Quelle ambiance ce soir 🔥'],
  ['UltraNord', 'On va le faire, je le sens !'],
  ['Hincha_10', 'Vamos !!!'],
  ['GoalGetter', 'Ref is having a shocker 😂'],
];

const demoChat = new Map<number, Message[]>();

export function demoMessages(matchId: number): Message[] {
  if (!demoChat.has(matchId)) {
    demoChat.set(
      matchId,
      seed.map(([username, body], i) => ({
        id: matchId * 1000 + i,
        match_id: matchId,
        user_id: `demo-${i}`,
        username,
        body,
        created_at: new Date(Date.now() - (seed.length - i) * 60000).toISOString(),
      })),
    );
  }
  return demoChat.get(matchId)!;
}

export function demoSend(matchId: number, body: string): Message {
  const msg: Message = {
    id: Date.now(),
    match_id: matchId,
    user_id: 'me',
    username: 'Moi',
    body,
    created_at: new Date().toISOString(),
  };
  demoMessages(matchId).push(msg);
  return msg;
}
