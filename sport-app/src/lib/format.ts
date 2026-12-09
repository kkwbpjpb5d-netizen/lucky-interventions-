import i18n from './i18n';

export function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString(i18n.language, { hour: '2-digit', minute: '2-digit' });
}

export function formatDay(iso: string) {
  return new Date(iso).toLocaleDateString(i18n.language, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}
