import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';
import fr from '@/locales/fr';
import en from '@/locales/en';
import es from '@/locales/es';
import pt from '@/locales/pt';
import de from '@/locales/de';
import it from '@/locales/it';
import { getPrefs } from './prefs';

/** Ajouter une langue = ajouter un fichier dans src/locales et une ligne ici. */
export const LANGUAGES = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'pt', label: 'Português' },
  { code: 'de', label: 'Deutsch' },
  { code: 'it', label: 'Italiano' },
] as const;

const resources = {
  fr: { translation: fr },
  en: { translation: en },
  es: { translation: es },
  pt: { translation: pt },
  de: { translation: de },
  it: { translation: it },
};

export function deviceLanguage() {
  const code = getLocales()[0]?.languageCode ?? 'en';
  return code in resources ? code : 'en';
}

i18n.use(initReactI18next).init({
  resources,
  lng: getPrefs().language ?? deviceLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export function setLanguage(code: string | null) {
  i18n.changeLanguage(code ?? deviceLanguage());
}

export default i18n;
