import { useCallback, useEffect, useMemo, useState } from 'react';
import { RefreshControl, SectionList, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MatchRow } from '@/components/MatchRow';
import { Chip, Crest } from '@/components/ui';
import { fetchCompetitions, fetchMatchesForDay, subscribeMatches } from '@/lib/api';
import { isDemo } from '@/lib/supabase';
import { usePrefs } from '@/lib/prefs';
import { colors } from '@/lib/theme';
import type { Competition, Match } from '@/lib/types';

const DAYS = [-1, 0, 1] as const;

export default function MatchesScreen() {
  const { t } = useTranslation();
  const { teamIds } = usePrefs();
  const [offset, setOffset] = useState<number>(0);
  const [matches, setMatches] = useState<Match[]>([]);
  const [competitions, setCompetitions] = useState<Record<number, Competition>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const day = new Date(Date.now() + offset * 86400000);
      const [list, comps] = await Promise.all([fetchMatchesForDay(day), fetchCompetitions()]);
      setMatches(list);
      setCompetitions(Object.fromEntries(comps.map((c) => [c.id, c])));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [offset]);

  useEffect(() => {
    load();
  }, [load]);

  // Scores mis à jour en direct, sans recharger.
  useEffect(
    () =>
      subscribeMatches((m) =>
        setMatches((prev) => prev.map((x) => (x.id === m.id ? { ...x, ...m } : x))),
      ),
    [],
  );

  const sections = useMemo(() => {
    const byComp = new Map<number, Match[]>();
    for (const m of matches) {
      const key = m.competition_id ?? 0;
      byComp.set(key, [...(byComp.get(key) ?? []), m]);
    }
    const mine = (list: Match[]) =>
      list.some((m) => teamIds.includes(m.home_team_id ?? -1) || teamIds.includes(m.away_team_id ?? -1));
    return [...byComp.entries()]
      .map(([id, data]) => ({ competition: competitions[id], data, mine: mine(data) }))
      .sort((a, b) => Number(b.mine) - Number(a.mine));
  }, [matches, competitions, teamIds]);

  const dayLabel = (d: number) =>
    d === -1 ? t('matches.yesterday') : d === 0 ? t('matches.today') : t('matches.tomorrow');

  return (
    <View style={{ flex: 1 }}>
      {isDemo && <Text style={styles.demo}>{t('matches.demo')}</Text>}
      <View style={styles.days}>
        {DAYS.map((d) => (
          <Chip key={d} label={dayLabel(d)} selected={offset === d} onPress={() => setOffset(d)} />
        ))}
      </View>
      <SectionList
        sections={sections}
        keyExtractor={(m) => String(m.id)}
        contentContainerStyle={{ padding: 16, paddingTop: 4, gap: 8 }}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.accent} />}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Crest uri={section.competition?.emblem ?? null} name={section.competition?.name ?? '?'} size={20} />
            <Text style={styles.sectionTitle}>{section.competition?.name ?? ''}</Text>
            {section.competition?.area && <Text style={styles.area}>{section.competition.area}</Text>}
          </View>
        )}
        renderItem={({ item }) => <MatchRow match={item} />}
        stickySectionHeadersEnabled={false}
        ListEmptyComponent={
          !loading ? <Text style={styles.empty}>{error ? t('matches.error') : t('matches.empty')}</Text> : undefined
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  demo: {
    backgroundColor: colors.warn,
    color: '#2A1B00',
    textAlign: 'center',
    paddingVertical: 4,
    fontSize: 12,
    fontWeight: '700',
  },
  days: { flexDirection: 'row', gap: 8, padding: 16, paddingBottom: 8 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 14, marginBottom: 4 },
  sectionTitle: { color: colors.text, fontWeight: '800', fontSize: 15 },
  area: { color: colors.muted, fontSize: 12 },
  empty: { color: colors.muted, textAlign: 'center', marginTop: 40 },
});
