import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Chip } from '@/components/ui';
import { SPORTS } from '@/lib/sports';
import { setPrefs, usePrefs } from '@/lib/prefs';
import { colors } from '@/lib/theme';

export default function Welcome() {
  const { t } = useTranslation();
  const { sports } = usePrefs();

  const toggle = (id: string) =>
    setPrefs({ sports: sports.includes(id) ? sports.filter((s) => s !== id) : [...sports, id] });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.logo}>🏟️</Text>
        <Text style={styles.title}>{t('onboarding.welcome')}</Text>
        <Text style={styles.tagline}>{t('onboarding.tagline')}</Text>

        <Text style={styles.section}>{t('onboarding.pickSports')}</Text>
        <View style={styles.chips}>
          {SPORTS.map((s) => (
            <View key={s.id} style={{ alignItems: 'center' }}>
              <Chip
                label={`${s.emoji}  ${t(`sports.${s.id}`)}`}
                selected={sports.includes(s.id)}
                onPress={() => toggle(s.id)}
                disabled={!s.available}
              />
              {!s.available && <Text style={styles.soon}>{t('onboarding.soon')}</Text>}
            </View>
          ))}
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <Button
          title={t('onboarding.next')}
          disabled={!sports.length}
          onPress={() => router.push('/onboarding/teams')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 48 },
  logo: { fontSize: 56, textAlign: 'center' },
  title: { color: colors.text, fontSize: 30, fontWeight: '800', textAlign: 'center', marginTop: 12 },
  tagline: { color: colors.muted, fontSize: 16, textAlign: 'center', marginTop: 10, lineHeight: 22 },
  section: { color: colors.text, fontSize: 18, fontWeight: '700', marginTop: 40, marginBottom: 14 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  soon: { color: colors.muted, fontSize: 11, marginTop: 3 },
  footer: { padding: 24, paddingTop: 8 },
});
