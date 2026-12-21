import 'expo-sqlite/localStorage/install';
import { useSyncExternalStore } from 'react';

/** Préférences gardées sur le téléphone (et recopiées dans le profil quand on est connecté). */
export type Prefs = {
  onboarded: boolean;
  sports: string[];
  teamIds: number[];
  language: string | null; // null = langue du téléphone
};

const KEY = 'tribune.prefs.v1';
const DEFAULT: Prefs = { onboarded: false, sports: ['football'], teamIds: [], language: null };

function load(): Prefs {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULT, ...JSON.parse(raw) } : DEFAULT;
  } catch {
    return DEFAULT;
  }
}

let current = load();
const listeners = new Set<() => void>();

export function getPrefs() {
  return current;
}

export function setPrefs(patch: Partial<Prefs>) {
  current = { ...current, ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {}
  listeners.forEach((l) => l());
}

export function usePrefs() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    getPrefs,
    getPrefs,
  );
}
