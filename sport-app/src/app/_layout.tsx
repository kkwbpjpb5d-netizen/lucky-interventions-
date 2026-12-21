import '@/lib/i18n';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useTranslation } from 'react-i18next';
import { colors } from '@/lib/theme';
import { usePrefs } from '@/lib/prefs';
import { saveProfilePrefs, useSession } from '@/lib/api';

export default function RootLayout() {
  const { t, i18n } = useTranslation();
  const prefs = usePrefs();
  const { session } = useSession();

  // Quand on est connecté, les choix (sports, équipes, langue) sont gardés dans le profil.
  useEffect(() => {
    if (session && prefs.onboarded) saveProfilePrefs(prefs.sports, prefs.teamIds, i18n.language);
  }, [session?.user.id, prefs.sports, prefs.teamIds, prefs.onboarded, i18n.language]);

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.bg },
          headerTintColor: colors.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.bg },
          headerBackTitle: '',
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding/index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding/teams" options={{ title: t('onboarding.pickTeams') }} />
        <Stack.Screen name="match/[id]" options={{ title: '' }} />
        <Stack.Screen name="auth" options={{ presentation: 'modal', title: t('auth.signIn') }} />
      </Stack>
    </>
  );
}
