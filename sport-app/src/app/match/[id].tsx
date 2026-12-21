import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Crest } from '@/components/ui';
import {
  blockUser,
  deleteMessage,
  fetchBlockedIds,
  fetchMatch,
  fetchMessages,
  reportMessage,
  sendMessage,
  subscribeMatches,
  subscribeMessages,
  useSession,
} from '@/lib/api';
import { formatDay, formatTime } from '@/lib/format';
import { isDemo } from '@/lib/supabase';
import { colors, radius } from '@/lib/theme';
import type { Match, Message } from '@/lib/types';

export default function MatchScreen() {
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const matchId = Number(id);
  const { session } = useSession();
  const [match, setMatch] = useState<Match | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const list = useRef<FlatList<Message>>(null);

  const canChat = isDemo || !!session;
  const myId = isDemo ? 'me' : session?.user.id;

  useEffect(() => {
    fetchMatch(matchId).then(setMatch);
    fetchMessages(matchId).then(setMessages).catch(() => {});
    const offMatch = subscribeMatches((m) => m.id === matchId && setMatch((prev) => ({ ...prev!, ...m })));
    const offChat = subscribeMessages(
      matchId,
      (m) => setMessages((prev) => (prev.some((x) => x.id === m.id) ? prev : [...prev, m])),
      (deletedId) => setMessages((prev) => prev.filter((x) => x.id !== deletedId)),
    );
    return () => {
      offMatch();
      offChat();
    };
  }, [matchId]);

  useEffect(() => {
    if (session) fetchBlockedIds().then(setBlocked);
  }, [session?.user.id]);

  const send = async () => {
    const body = text.trim();
    if (!body) return;
    setSending(true);
    try {
      const local = await sendMessage(matchId, body);
      if (local) setMessages((prev) => [...prev, local]);
      setText('');
    } catch (e) {
      Alert.alert((e as Error).message === 'slow_down' ? t('match.slowDown') : (e as Error).message);
    } finally {
      setSending(false);
    }
  };

  const openActions = (m: Message) => {
    if (!canChat) return;
    const buttons =
      m.user_id === myId
        ? [
            {
              text: t('match.delete'),
              style: 'destructive' as const,
              onPress: () => {
                deleteMessage(m.id);
                setMessages((prev) => prev.filter((x) => x.id !== m.id));
              },
            },
          ]
        : [
            {
              text: t('match.report'),
              onPress: () => reportMessage(m.id).then(() => Alert.alert(t('match.reported'))),
            },
            {
              text: t('match.block'),
              style: 'destructive' as const,
              onPress: () =>
                blockUser(m.user_id).then(() => {
                  setBlocked((b) => [...b, m.user_id]);
                  Alert.alert(t('match.blocked'));
                }),
            },
          ];
    Alert.alert(m.username, m.body, [...buttons, { text: t('match.cancel'), style: 'cancel' }]);
  };

  const visible = messages.filter((m) => !blocked.includes(m.user_id));
  const live = match?.status === 'LIVE' || match?.status === 'PAUSED';

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1, backgroundColor: colors.bg }}>
      <Stack.Screen options={{ title: match ? `${match.home_name} – ${match.away_name}` : '' }} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={100}
      >
        {match ? (
          <View style={styles.header}>
            <View style={styles.side}>
              <Crest uri={match.home_crest} name={match.home_name} size={48} />
              <Text style={styles.team} numberOfLines={2}>
                {match.home_name}
              </Text>
            </View>
            <View style={styles.center}>
              <Text style={[styles.score, live && { color: colors.live }]}>
                {match.home_score !== null ? `${match.home_score} - ${match.away_score}` : formatTime(match.utc_date)}
              </Text>
              <Text style={[styles.meta, live && { color: colors.live, fontWeight: '800' }]}>
                {match.status === 'LIVE'
                  ? t('matches.live')
                  : match.status === 'PAUSED'
                    ? t('matches.halftime')
                    : match.status === 'FINISHED'
                      ? t('matches.finished')
                      : formatDay(match.utc_date)}
              </Text>
              {match.matchday && <Text style={styles.meta}>{t('match.matchday', { n: match.matchday })}</Text>}
            </View>
            <View style={styles.side}>
              <Crest uri={match.away_crest} name={match.away_name} size={48} />
              <Text style={styles.team} numberOfLines={2}>
                {match.away_name}
              </Text>
            </View>
          </View>
        ) : (
          <ActivityIndicator color={colors.accent} style={{ margin: 24 }} />
        )}

        <Text style={styles.chatTitle}>💬 {t('match.chat')}</Text>
        <Text style={styles.rules}>{t('match.rules')}</Text>

        <FlatList
          ref={list}
          data={visible}
          keyExtractor={(m) => String(m.id)}
          contentContainerStyle={{ padding: 16, gap: 8, flexGrow: 1 }}
          onContentSizeChange={() => list.current?.scrollToEnd({ animated: false })}
          ListEmptyComponent={<Text style={styles.empty}>{t('match.chatEmpty')}</Text>}
          renderItem={({ item }) => {
            const mine = item.user_id === myId;
            return (
              <Pressable
                onLongPress={() => openActions(item)}
                style={[styles.bubble, mine && styles.mine]}
              >
                {!mine && <Text style={styles.author}>{item.username}</Text>}
                <Text style={[styles.body, mine && { color: colors.accentText }]}>{item.body}</Text>
                <Text style={[styles.time, mine && { color: colors.accentText }]}>{formatTime(item.created_at)}</Text>
              </Pressable>
            );
          }}
        />

        {canChat ? (
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder={t('match.placeholder')}
              placeholderTextColor={colors.muted}
              value={text}
              onChangeText={setText}
              maxLength={500}
              onSubmitEditing={send}
              returnKeyType="send"
            />
            <Pressable onPress={send} disabled={sending || !text.trim()} style={styles.sendBtn}>
              <Text style={styles.sendText}>{t('match.send')}</Text>
            </Pressable>
          </View>
        ) : (
          <View style={{ padding: 16, gap: 8 }}>
            <Text style={styles.empty}>{t('match.loginToChat')}</Text>
            <Button title={t('match.login')} onPress={() => router.push('/auth')} />
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    margin: 16,
    marginBottom: 8,
    padding: 16,
    borderRadius: radius,
  },
  side: { flex: 1, alignItems: 'center', gap: 8 },
  center: { alignItems: 'center', paddingHorizontal: 8 },
  team: { color: colors.text, fontWeight: '700', textAlign: 'center' },
  score: { color: colors.text, fontSize: 32, fontWeight: '900' },
  meta: { color: colors.muted, fontSize: 12, marginTop: 2 },
  chatTitle: { color: colors.text, fontWeight: '800', fontSize: 16, marginHorizontal: 16, marginTop: 8 },
  rules: { color: colors.muted, fontSize: 11, marginHorizontal: 16, marginTop: 2 },
  empty: { color: colors.muted, textAlign: 'center', marginTop: 16 },
  bubble: {
    alignSelf: 'flex-start',
    maxWidth: '85%',
    backgroundColor: colors.card,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  mine: { alignSelf: 'flex-end', backgroundColor: colors.accent },
  author: { color: colors.accent, fontWeight: '700', fontSize: 12, marginBottom: 2 },
  body: { color: colors.text, fontSize: 15 },
  time: { color: colors.muted, fontSize: 10, alignSelf: 'flex-end', marginTop: 2 },
  inputRow: { flexDirection: 'row', gap: 8, padding: 12, borderTopWidth: 1, borderTopColor: colors.border },
  input: {
    flex: 1,
    backgroundColor: colors.card,
    color: colors.text,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
  },
  sendBtn: { backgroundColor: colors.accent, borderRadius: 999, paddingHorizontal: 16, justifyContent: 'center' },
  sendText: { color: colors.accentText, fontWeight: '800' },
});
