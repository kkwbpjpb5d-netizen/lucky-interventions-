import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import Constants from 'expo-constants';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Chip } from '@/components/ui';
import { deleteMyAccount, fetchUsername, useSession } from '@/lib/api';
import { LANGUAGES, setLanguage } from '@/lib/i18n';
import { setPrefs, usePrefs } from '@/lib/prefs';
import { supabase } from '@/lib/supabase';
import { colors, radius } from '@/lib/theme';

export default function ProfileScreen() {
  const { t } = useTranslation();
  const { session } = useSession();
  const { language } = usePrefs();
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    if (session) fetchUsername(session.user.id).then(setUsername);
    else setUsername(null);
  }, [session?.user.id]);

  const chooseLanguage = (code: string | null) => {
    setPrefs({ language: code });
    setLanguage(code);
  };

  const confirmDelete = () =>
    Alert.alert(t('profile.deleteAccount'), t('profile.deleteConfirm'), [
      { text: t('profile.cancel'), style: 'cancel' },
      {
        text: t('profile.delete'),
        style: 'destructive',
        onPress: () => deleteMyAccount().catch((e) => Alert.alert(String(e.message ?? e))),
      },
    ]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
      <View style={styles.card}>
        {session ? (
          <>
            <Text style={styles.text}>
              {t('profile.signedInAs', { name: username ?? session.user.email })}
            </Text>
            <Button title={t('profile.signOut')} variant="ghost" onPress={() => supabase?.auth.signOut()} />
          </>
        ) : (
          <>
            <Text style={styles.text}>{t('profile.guest')}</Text>
            <Button title={t('match.login')} onPress={() => router.push('/auth')} />
          </>
        )}
      </View>

      <Button title={t('profile.editPrefs')} variant="ghost" onPress={() => router.push('/onboarding')} />

      <View style={styles.card}>
        <Text style={styles.label}>{t('profile.language')}</Text>
        <View style={styles.chips}>
          <Chip label={t('profile.system')} selected={language === null} onPress={() => chooseLanguage(null)} />
          {LANGUAGES.map((l) => (
            <Chip key={l.code} label={l.label} selected={language === l.code} onPress={() => chooseLanguage(l.code)} />
          ))}
        </View>
      </View>

      {session && <Button title={t('profile.deleteAccount')} variant="danger" onPress={confirmDelete} />}

      <Text style={styles.footer}>
        {t('profile.version', { v: Constants.expoConfig?.version ?? '' })} · {t('profile.dataSource')}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: radius, padding: 16, gap: 12 },
  text: { color: colors.text, fontSize: 16 },
  label: { color: colors.muted, fontWeight: '700' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  footer: { color: colors.muted, textAlign: 'center', fontSize: 12, marginTop: 8 },
});
