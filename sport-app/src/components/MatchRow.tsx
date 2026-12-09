import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Crest } from './ui';
import { colors, radius } from '@/lib/theme';
import { formatDay, formatTime } from '@/lib/format';
import type { Match } from '@/lib/types';

export function MatchRow({ match, showDate }: { match: Match; showDate?: boolean }) {
  const { t } = useTranslation();
  const hasScore = match.home_score !== null && match.away_score !== null;
  const live = match.status === 'LIVE' || match.status === 'PAUSED';

  let statusLabel = formatTime(match.utc_date);
  if (match.status === 'LIVE') statusLabel = t('matches.live');
  else if (match.status === 'PAUSED') statusLabel = t('matches.halftime');
  else if (match.status === 'FINISHED') statusLabel = t('matches.finished');
  else if (match.status === 'POSTPONED') statusLabel = t('matches.postponed');
  else if (match.status === 'CANCELLED') statusLabel = t('matches.cancelled');

  return (
    <Pressable
      onPress={() => router.push(`/match/${match.id}`)}
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]}
    >
      <View style={styles.status}>
        {showDate && <Text style={styles.date}>{formatDay(match.utc_date)}</Text>}
        <Text style={[styles.statusText, live && { color: colors.live, fontWeight: '800' }]}>
          {statusLabel}
        </Text>
      </View>
      <View style={styles.teams}>
        <TeamLine name={match.home_name} crest={match.home_crest} score={hasScore ? match.home_score : null} live={live} />
        <TeamLine name={match.away_name} crest={match.away_crest} score={hasScore ? match.away_score : null} live={live} />
      </View>
    </Pressable>
  );
}

function TeamLine({ name, crest, score, live }: { name: string; crest: string | null; score: number | null; live: boolean }) {
  return (
    <View style={styles.teamLine}>
      <Crest uri={crest} name={name} size={22} />
      <Text style={styles.teamName} numberOfLines={1}>
        {name}
      </Text>
      <Text style={[styles.score, live && { color: colors.live }]}>{score ?? ''}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius,
    padding: 12,
    gap: 12,
    alignItems: 'center',
  },
  status: { width: 70, alignItems: 'center' },
  date: { color: colors.muted, fontSize: 11, marginBottom: 2 },
  statusText: { color: colors.muted, fontSize: 12, fontWeight: '600', textAlign: 'center' },
  teams: { flex: 1, gap: 8 },
  teamLine: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  teamName: { flex: 1, color: colors.text, fontSize: 15, fontWeight: '600' },
  score: { color: colors.text, fontSize: 17, fontWeight: '800', minWidth: 18, textAlign: 'right' },
});
