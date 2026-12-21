import type fr from './fr';

const it: typeof fr = {
  sports: { football: 'Calcio', basketball: 'Basket', tennis: 'Tennis', rugby: 'Rugby', handball: 'Pallamano', f1: 'Formula 1' },
  onboarding: {
    welcome: 'Benvenuto su Tribune',
    tagline: 'I risultati delle tue squadre e la chat dei tifosi, in tutto il mondo.',
    start: 'Andiamo',
    pickSports: 'Quali sport segui?',
    soon: 'Presto',
    next: 'Avanti',
    pickTeams: 'Scegli le tue squadre',
    pickTeamsHint: 'Tocca un campionato per vedere le squadre.',
    skip: 'Salta',
    done: 'Fine',
    selected_one: '{{count}} squadra scelta',
    selected_other: '{{count}} squadre scelte',
  },
  tabs: { matches: 'Partite', myTeams: 'Le mie squadre', profile: 'Profilo' },
  matches: {
    yesterday: 'Ieri', today: 'Oggi', tomorrow: 'Domani',
    empty: 'Nessuna partita quel giorno.',
    live: 'IN DIRETTA', halftime: 'INTERVALLO', finished: 'Finale', postponed: 'Rinviata', cancelled: 'Annullata',
    demo: 'Modalità demo: dati di esempio',
    error: 'Impossibile caricare le partite. Controlla la connessione.',
  },
  myTeams: { empty: 'Non hai ancora scelto nessuna squadra.', choose: 'Scegli le mie squadre', upcoming: 'Prossime', recent: 'Risultati', none: 'Nessuna partita questa settimana.' },
  match: {
    chat: 'Chat dei tifosi', chatEmpty: 'Commenta per primo!', placeholder: 'Il tuo messaggio…', send: 'Invia',
    loginToChat: 'Accedi per partecipare alla chat', login: 'Accedi',
    report: 'Segnala questo messaggio', block: 'Blocca questo utente', delete: 'Elimina il mio messaggio',
    reported: 'Grazie, il messaggio è stato segnalato.', blocked: 'Utente bloccato.',
    slowDown: 'Calma! Aspetta qualche secondo.', cancel: 'Annulla',
    rules: 'Sii rispettoso: insulti, razzismo e odio sono vietati.', matchday: 'Giornata {{n}}',
  },
  auth: {
    signIn: 'Accedi', signUp: 'Crea account', email: 'Email', password: 'Password (min. 8 caratteri)',
    username: 'Nome utente (da 3 a 20 caratteri)', toSignUp: 'Non hai un account? Creane uno', toSignIn: 'Hai già un account? Accedi',
    terms: "Creando un account accetti le regole della community: niente insulti, razzismo, molestie o contenuti illegali. I messaggi segnalati possono essere rimossi e gli account bannati.",
    checkEmail: "Account creato! Controlla l'email per confermare l'indirizzo, poi accedi.",
    demo: 'Gli account funzioneranno quando il database sarà collegato.',
    badUsername: 'Nome utente: da 3 a 20 lettere, cifre, "_", "." o "-".', error: 'Errore: {{message}}',
  },
  profile: {
    guest: 'Non hai effettuato l’accesso.', signedInAs: 'Connesso come {{name}}', editPrefs: 'Modifica sport e squadre',
    language: 'Lingua', system: 'Lingua del telefono', signOut: 'Esci', deleteAccount: 'Elimina il mio account',
    deleteConfirm: 'Il tuo account e i tuoi messaggi saranno eliminati definitivamente.', delete: 'Elimina', cancel: 'Annulla',
    version: 'Versione {{v}}', dataSource: 'Dati calcio: football-data.org',
  },
};
export default it;
