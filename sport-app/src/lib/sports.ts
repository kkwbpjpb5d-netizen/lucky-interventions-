/** Sports proposés. Seul le football a des données pour l'instant, les autres arrivent ensuite. */
export const SPORTS = [
  { id: 'football', emoji: '⚽', available: true },
  { id: 'basketball', emoji: '🏀', available: false },
  { id: 'tennis', emoji: '🎾', available: false },
  { id: 'rugby', emoji: '🏉', available: false },
  { id: 'handball', emoji: '🤾', available: false },
  { id: 'f1', emoji: '🏎️', available: false },
] as const;

export type SportId = (typeof SPORTS)[number]['id'];
