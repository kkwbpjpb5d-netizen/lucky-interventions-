import { useCallback, useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { MatchRow } from '@/components/MatchRow';
import { Button } from '@/components/ui';
import { fetchMatchesForTeams, subscribeMatches } from '@/lib/api';
import { usePrefs } from '@/lib/prefs';
import { colors } from '@/lib/theme';
import type { Match } from '@/lib/types';

export default function MyTeamsScreen() {
  const { t } = useTranslation();
  const { teamIds } = usePrefs();
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setMatches(await fetchMatchesForTeams(teamIds));
    } catch {
    } finally {
      setLoading(false);
    }
  }, [teamIds]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(
    () => subscribeMatches((m) => setMatches((prev) => prev.map((x) => (x.id === m.id ? { ...x, ...m } : x)))),
    [],
  );

  if (!teamIds.length) {
    return (
      <View style={styles.center}>
        <Text style={styles.big}>⭐</Text>
        <Text style={styles.empty}>{t('myTeams.empty')}</Text>
        <Button title={t('myTeams.choose')} onPress={() => router.push('/onboarding/teams')} />
      </View>
    );
  }

  const live = matches.filter((m) => m.status === 'LIVE' || m.status === 'PAUSED');
  const upcoming = matches.filter((m) => m.status === 'SCHEDULED');
  const recent = matches.filter((m) => m.status === 'FINISHED').reverse();

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16, gap: 8 }}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.accent} />}
    >
      {live.length > 0 && <Text style={[styles.title, { color: colors.live }]}>{t('matches.live')}</Text>}
      {live.map((m) => (
        <MatchRow key={m.id} match={m} />
      ))}
      <Text style={styles.title}>{t('myTeams.upcoming')}</Text>
      {upcoming.length ? upcoming.map((m) => <MatchRow key={m.id} match={m} showDate />) : (
        <Text style={styles.muted}>{t('myTeams.none')}</Text>
      )}
      {recent.length > 0 && <Text style={styles.title}>{t('myTeams.recent')}</Text>}
      {recent.map((m) => (
        <MatchRow key={m.id} match={m} showDate />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 16 },
  big: { fontSize: 48 },
  empty: { color: colors.muted, fontSize: 16, textAlign: 'center' },
  title: { color: colors.text, fontWeight: '800', fontSize: 16, marginTop: 12 },
  muted: { color: colors.muted },
});
