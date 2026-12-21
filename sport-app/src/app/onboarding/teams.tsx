import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Crest } from '@/components/ui';
import { fetchCompetitions, fetchTeams } from '@/lib/api';
import { setPrefs, usePrefs } from '@/lib/prefs';
import { colors, radius } from '@/lib/theme';
import type { Competition, Team } from '@/lib/types';

export default function PickTeams() {
  const { t } = useTranslation();
  const { teamIds } = usePrefs();
  const [competitions, setCompetitions] = useState<Competition[] | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [teams, setTeams] = useState<Record<number, Team[]>>({});

  useEffect(() => {
    fetchCompetitions()
      .then(setCompetitions)
      .catch(() => setCompetitions([]));
  }, []);

  const openCompetition = async (id: number) => {
    setOpen(open === id ? null : id);
    if (!teams[id]) {
      const list = await fetchTeams(id).catch(() => []);
      setTeams((prev) => ({ ...prev, [id]: list }));
    }
  };

  const toggleTeam = (id: number) =>
    setPrefs({ teamIds: teamIds.includes(id) ? teamIds.filter((x) => x !== id) : [...teamIds, id] });

  const finish = () => {
    setPrefs({ onboarded: true });
    router.dismissAll();
    router.replace('/');
  };

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }}>
        <Text style={styles.hint}>{t('onboarding.pickTeamsHint')}</Text>
        {!competitions && <ActivityIndicator color={colors.accent} style={{ marginTop: 30 }} />}
        {competitions?.map((c) => (
          <View key={c.id} style={styles.comp}>
            <Pressable style={styles.compHeader} onPress={() => openCompetition(c.id)}>
              <Crest uri={c.emblem} name={c.name} size={28} />
              <View style={{ flex: 1 }}>
                <Text style={styles.compName}>{c.name}</Text>
                {c.area && <Text style={styles.compArea}>{c.area}</Text>}
              </View>
              <Text style={styles.chevron}>{open === c.id ? '▲' : '▼'}</Text>
            </Pressable>
            {open === c.id && (
              <View style={styles.teamGrid}>
                {!teams[c.id] && <ActivityIndicator color={colors.accent} />}
                {teams[c.id]?.map((team) => {
                  const selected = teamIds.includes(team.id);
                  return (
                    <Pressable
                      key={team.id}
                      onPress={() => toggleTeam(team.id)}
                      style={[styles.team, selected && styles.teamSelected]}
                    >
                      <Crest uri={team.crest} name={team.short_name ?? team.name} size={36} />
                      <Text style={styles.teamName} numberOfLines={2}>
                        {team.short_name ?? team.name}
                      </Text>
                      {selected && <Text style={styles.check}>★</Text>}
                    </Pressable>
                  );
                })}
              </View>
            )}
          </View>
        ))}
      </ScrollView>
      <View style={styles.footer}>
        <Text style={styles.count}>{t('onboarding.selected', { count: teamIds.length })}</Text>
        <Button title={teamIds.length ? t('onboarding.done') : t('onboarding.skip')} onPress={finish} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  hint: { color: colors.muted, marginBottom: 4 },
  comp: { backgroundColor: colors.card, borderRadius: radius, overflow: 'hidden' },
  compHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  compName: { color: colors.text, fontSize: 16, fontWeight: '700' },
  compArea: { color: colors.muted, fontSize: 12 },
  chevron: { color: colors.muted },
  teamGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, padding: 12, paddingTop: 0 },
  team: {
    width: '31%',
    alignItems: 'center',
    gap: 6,
    padding: 10,
    borderRadius: 12,
    backgroundColor: colors.cardAlt,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  teamSelected: { borderColor: colors.accent },
  teamName: { color: colors.text, fontSize: 12, textAlign: 'center' },
  check: { position: 'absolute', top: 4, right: 6, color: colors.accent },
  footer: { padding: 16, gap: 8 },
  count: { color: colors.muted, textAlign: 'center' },
});
