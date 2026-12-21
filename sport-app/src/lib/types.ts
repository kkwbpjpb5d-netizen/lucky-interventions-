export type MatchStatus = 'SCHEDULED' | 'LIVE' | 'PAUSED' | 'FINISHED' | 'POSTPONED' | 'CANCELLED';

export type Competition = {
  id: number;
  sport: string;
  code: string | null;
  name: string;
  area: string | null;
  emblem: string | null;
};

export type Team = {
  id: number;
  name: string;
  short_name: string | null;
  crest: string | null;
  area: string | null;
};

export type Match = {
  id: number;
  sport: string;
  competition_id: number | null;
  utc_date: string;
  status: MatchStatus;
  matchday: number | null;
  home_team_id: number | null;
  away_team_id: number | null;
  home_name: string;
  away_name: string;
  home_crest: string | null;
  away_crest: string | null;
  home_score: number | null;
  away_score: number | null;
};

export type Message = {
  id: number;
  match_id: number;
  user_id: string;
  username: string;
  body: string;
  created_at: string;
};
