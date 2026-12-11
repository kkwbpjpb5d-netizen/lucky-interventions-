import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui';
import { isDemo, supabase } from '@/lib/supabase';
import { colors, radius } from '@/lib/theme';

export default function AuthScreen() {
  const { t } = useTranslation();
  const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [busy, setBusy] = useState(false);
  const [info, setInfo] = useState<string | null>(null);

  const submit = async () => {
    if (!supabase) return;
    setInfo(null);
    if (mode === 'signUp' && !/^[A-Za-z0-9_.-]{3,20}$/.test(username)) {
      setInfo(t('auth.badUsername'));
      return;
    }
    setBusy(true);
    try {
      if (mode === 'signIn') {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        router.back();
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { username } },
        });
        if (error) throw error;
        if (data.session) router.back();
        else setInfo(t('auth.checkEmail'));
      }
    } catch (e) {
      setInfo(t('auth.error', { message: (e as Error).message }));
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>{mode === 'signIn' ? t('auth.signIn') : t('auth.signUp')}</Text>
        {isDemo && <Text style={styles.info}>{t('auth.demo')}</Text>}
        {mode === 'signUp' && (
          <TextInput
            style={styles.input}
            placeholder={t('auth.username')}
            placeholderTextColor={colors.muted}
            autoCapitalize="none"
            autoCorrect={false}
            value={username}
            onChangeText={setUsername}
            maxLength={20}
          />
        )}
        <TextInput
          style={styles.input}
          placeholder={t('auth.email')}
          placeholderTextColor={colors.muted}
          autoCapitalize="none"
          keyboardType="email-address"
          autoComplete="email"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder={t('auth.password')}
          placeholderTextColor={colors.muted}
          secureTextEntry
          autoComplete={mode === 'signIn' ? 'current-password' : 'new-password'}
          value={password}
          onChangeText={setPassword}
        />
        {mode === 'signUp' && <Text style={styles.terms}>{t('auth.terms')}</Text>}
        {info && <Text style={styles.info}>{info}</Text>}
        <Button
          title={mode === 'signIn' ? t('auth.signIn') : t('auth.signUp')}
          onPress={submit}
          disabled={busy || isDemo || !email || password.length < 8}
        />
        <Button
          title={mode === 'signIn' ? t('auth.toSignUp') : t('auth.toSignIn')}
          variant="ghost"
          onPress={() => {
            setMode(mode === 'signIn' ? 'signUp' : 'signIn');
            setInfo(null);
          }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 12 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800', marginBottom: 8 },
  input: {
    backgroundColor: colors.card,
    color: colors.text,
    borderRadius: radius,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  terms: { color: colors.muted, fontSize: 12, lineHeight: 17 },
  info: { color: colors.warn },
});
