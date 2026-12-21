import type fr from './fr';

const de: typeof fr = {
  sports: { football: 'Fußball', basketball: 'Basketball', tennis: 'Tennis', rugby: 'Rugby', handball: 'Handball', f1: 'Formel 1' },
  onboarding: {
    welcome: 'Willkommen bei Tribune',
    tagline: 'Die Ergebnisse deiner Teams und der Fan-Chat, überall auf der Welt.',
    start: "Los geht's",
    pickSports: 'Welche Sportarten verfolgst du?',
    soon: 'Bald',
    next: 'Weiter',
    pickTeams: 'Wähle deine Teams',
    pickTeamsHint: 'Tippe auf eine Liga, um ihre Teams zu sehen.',
    skip: 'Überspringen',
    done: 'Fertig',
    selected_one: '{{count}} Team gewählt',
    selected_other: '{{count}} Teams gewählt',
  },
  tabs: { matches: 'Spiele', myTeams: 'Meine Teams', profile: 'Profil' },
  matches: {
    yesterday: 'Gestern', today: 'Heute', tomorrow: 'Morgen',
    empty: 'Keine Spiele an diesem Tag.',
    live: 'LIVE', halftime: 'HALBZEIT', finished: 'Beendet', postponed: 'Verschoben', cancelled: 'Abgesagt',
    demo: 'Demo-Modus: Beispieldaten',
    error: 'Spiele konnten nicht geladen werden. Prüfe deine Verbindung.',
  },
  myTeams: { empty: 'Du hast noch kein Team gewählt.', choose: 'Meine Teams wählen', upcoming: 'Demnächst', recent: 'Ergebnisse', none: 'Diese Woche keine Spiele.' },
  match: {
    chat: 'Fan-Chat', chatEmpty: 'Schreib als Erster etwas!', placeholder: 'Deine Nachricht…', send: 'Senden',
    loginToChat: 'Melde dich an, um mitzuchatten', login: 'Anmelden',
    report: 'Nachricht melden', block: 'Nutzer blockieren', delete: 'Meine Nachricht löschen',
    reported: 'Danke, die Nachricht wurde gemeldet.', blocked: 'Nutzer blockiert.',
    slowDown: 'Langsam! Warte ein paar Sekunden.', cancel: 'Abbrechen',
    rules: 'Bleib respektvoll: Beleidigungen, Rassismus und Hass sind verboten.', matchday: 'Spieltag {{n}}',
  },
  auth: {
    signIn: 'Anmelden', signUp: 'Konto erstellen', email: 'E-Mail', password: 'Passwort (mind. 8 Zeichen)',
    username: 'Benutzername (3 bis 20 Zeichen)', toSignUp: 'Noch kein Konto? Jetzt erstellen', toSignIn: 'Schon ein Konto? Anmelden',
    terms: 'Mit dem Erstellen eines Kontos akzeptierst du die Community-Regeln: keine Beleidigungen, kein Rassismus, keine Belästigung, keine illegalen Inhalte. Gemeldete Nachrichten können gelöscht und Konten gesperrt werden.',
    checkEmail: 'Konto erstellt! Bestätige deine E-Mail-Adresse und melde dich dann an.',
    demo: 'Konten funktionieren, sobald die Datenbank verbunden ist.',
    badUsername: 'Benutzername: 3 bis 20 Buchstaben, Ziffern, „_“, „.“ oder „-“.', error: 'Fehler: {{message}}',
  },
  profile: {
    guest: 'Du bist nicht angemeldet.', signedInAs: 'Angemeldet als {{name}}', editPrefs: 'Sportarten und Teams ändern',
    language: 'Sprache', system: 'Telefonsprache', signOut: 'Abmelden', deleteAccount: 'Mein Konto löschen',
    deleteConfirm: 'Dein Konto und deine Nachrichten werden endgültig gelöscht.', delete: 'Löschen', cancel: 'Abbrechen',
    version: 'Version {{v}}', dataSource: 'Fußballdaten: football-data.org',
  },
};
export default de;
