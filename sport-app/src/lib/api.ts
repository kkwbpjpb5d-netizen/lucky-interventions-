import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { isDemo, supabase } from './supabase';
import { demoCompetitions, demoMatches, demoMessages, demoSend, demoTeams } from './demo';
import type { Competition, Match, Message, Team } from './types';

// ───────────── Matchs ─────────────

function dayRange(day: Date) {
  const start = new Date(day);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start.getTime() + 86400000);
  return [start.toISOString(), end.toISOString()] as const;
}

export async function fetchMatchesForDay(day: Date): Promise<Match[]> {
  const [from, to] = dayRange(day);
  if (isDemo) return demoMatches.filter((m) => m.utc_date >= from && m.utc_date < to);
  const { data, error } = await supabase!
    .from('matches')
    .select('*')
    .gte('utc_date', from)
    .lt('utc_date', to)
    .order('utc_date');
  if (error) throw error;
  return data as Match[];
}

export async function fetchMatchesForTeams(teamIds: number[]): Promise<Match[]> {
  if (!teamIds.length) return [];
  const from = new Date(Date.now() - 4 * 86400000).toISOString();
  if (isDemo) {
    return demoMatches.filter(
      (m) =>
        m.utc_date >= from &&
        (teamIds.includes(m.home_team_id ?? -1) || teamIds.includes(m.away_team_id ?? -1)),
    );
  }
  const ids = teamIds.join(',');
  const { data, error } = await supabase!
    .from('matches')
    .select('*')
    .gte('utc_date', from)
    .or(`home_team_id.in.(${ids}),away_team_id.in.(${ids})`)
    .order('utc_date');
  if (error) throw error;
  return data as Match[];
}

export async function fetchMatch(id: number): Promise<Match | null> {
  if (isDemo) return demoMatches.find((m) => m.id === id) ?? null;
  const { data } = await supabase!.from('matches').select('*').eq('id', id).maybeSingle();
  return (data as Match) ?? null;
}

/** Appelle `onChange` à chaque mise à jour d'un score (temps réel). */
export function subscribeMatches(onChange: (m: Match) => void) {
  if (isDemo) return () => {};
  const channel = supabase!
    .channel('matches')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'matches' }, (p) =>
      onChange(p.new as Match),
    )
    .subscribe();
  return () => {
    supabase!.removeChannel(channel);
  };
}

// ───────────── Compétitions et équipes ─────────────

export async function fetchCompetitions(): Promise<Competition[]> {
  if (isDemo) return demoCompetitions;
  const { data, error } = await supabase!.from('competitions').select('*').order('name');
  if (error) throw error;
  return data as Competition[];
}

export async function fetchTeams(competitionId: number): Promise<Team[]> {
  if (isDemo) return demoTeams.filter((t) => t.competition_id === competitionId);
  const { data, error } = await supabase!
    .from('competition_teams')
    .select('teams(id,name,short_name,crest,area)')
    .eq('competition_id', competitionId);
  if (error) throw error;
  return (data as unknown as { teams: Team }[])
    .map((r) => r.teams)
    .filter(Boolean)
    .sort((a, b) => a.name.localeCompare(b.name));
}

// ───────────── Chat ─────────────

export async function fetchMessages(matchId: number): Promise<Message[]> {
  if (isDemo) return [...demoMessages(matchId)];
  const { data, error } = await supabase!
    .from('messages')
    .select('id,match_id,user_id,username,body,created_at')
    .eq('match_id', matchId)
    .order('created_at', { ascending: false })
    .limit(100);
  if (error) throw error;
  return (data as Message[]).reverse();
}

export function subscribeMessages(
  matchId: number,
  onInsert: (m: Message) => void,
  onDelete: (id: number) => void,
) {
  if (isDemo) return () => {};
  const channel = supabase!
    .channel(`chat-${matchId}`)
    .on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'messages', filter: `match_id=eq.${matchId}` },
      (p) => onInsert(p.new as Message),
    )
    .on(
      'postgres_changes',
      { event: 'UPDATE', schema: 'public', table: 'messages', filter: `match_id=eq.${matchId}` },
      (p) => {
        if ((p.new as { hidden?: boolean }).hidden) onDelete((p.new as Message).id);
      },
    )
    .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'messages' }, (p) =>
      onDelete((p.old as Message).id),
    )
    .subscribe();
  return () => {
    supabase!.removeChannel(channel);
  };
}

export async function sendMessage(matchId: number, body: string): Promise<Message | null> {
  if (isDemo) return demoSend(matchId, body);
  const { error } = await supabase!.from('messages').insert({ match_id: matchId, body });
  if (error) throw new Error(error.message.includes('slow_down') ? 'slow_down' : error.message);
  return null; // le message revient par le temps réel
}

export async function deleteMessage(id: number) {
  if (isDemo) return;
  await supabase!.from('messages').delete().eq('id', id);
}

export async function reportMessage(id: number) {
  if (isDemo) return;
  await supabase!.from('reports').upsert({ message_id: id }, { onConflict: 'message_id,reporter_id' });
}

export async function blockUser(userId: string) {
  if (isDemo) return;
  await supabase!.from('blocks').upsert({ blocked_id: userId }, { onConflict: 'blocker_id,blocked_id' });
}

export async function fetchBlockedIds(): Promise<string[]> {
  if (isDemo) return [];
  const { data } = await supabase!.from('blocks').select('blocked_id');
  return (data ?? []).map((r: { blocked_id: string }) => r.blocked_id);
}

// ───────────── Compte ─────────────

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(!isDemo);
  useEffect(() => {
    if (isDemo) return;
    supabase!.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data } = supabase!.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  return { session, loading };
}

export async function fetchUsername(userId: string): Promise<string | null> {
  if (isDemo) return null;
  const { data } = await supabase!.from('profiles').select('username').eq('id', userId).maybeSingle();
  return data?.username ?? null;
}

/** Recopie les préférences du téléphone dans le profil, pour les retrouver sur un autre appareil. */
export async function saveProfilePrefs(sports: string[], teamIds: number[], locale: string) {
  if (isDemo) return;
  const { data } = await supabase!.auth.getUser();
  if (!data.user) return;
  await supabase!
    .from('profiles')
    .update({ sports, team_ids: teamIds, locale })
    .eq('id', data.user.id);
}

export async function deleteMyAccount() {
  if (isDemo) return;
  const { error } = await supabase!.rpc('delete_my_account');
  if (error) throw error;
  await supabase!.auth.signOut();
}
