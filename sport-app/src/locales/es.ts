import type fr from './fr';

const es: typeof fr = {
  sports: { football: 'Fútbol', basketball: 'Baloncesto', tennis: 'Tenis', rugby: 'Rugby', handball: 'Balonmano', f1: 'Fórmula 1' },
  onboarding: {
    welcome: 'Bienvenido a Tribune',
    tagline: 'Los resultados de tus equipos y el chat de la afición, en todo el mundo.',
    start: '¡Vamos!',
    pickSports: '¿Qué deportes sigues?',
    soon: 'Pronto',
    next: 'Siguiente',
    pickTeams: 'Elige tus equipos',
    pickTeamsHint: 'Toca una liga para ver sus equipos.',
    skip: 'Omitir',
    done: 'Terminar',
    selected_one: '{{count}} equipo elegido',
    selected_other: '{{count}} equipos elegidos',
  },
  tabs: { matches: 'Partidos', myTeams: 'Mis equipos', profile: 'Perfil' },
  matches: {
    yesterday: 'Ayer', today: 'Hoy', tomorrow: 'Mañana',
    empty: 'No hay partidos ese día.',
    live: 'EN VIVO', halftime: 'DESCANSO', finished: 'Final', postponed: 'Aplazado', cancelled: 'Cancelado',
    demo: 'Modo demo: datos de ejemplo',
    error: 'No se pudieron cargar los partidos. Revisa tu conexión.',
  },
  myTeams: { empty: 'Aún no has elegido ningún equipo.', choose: 'Elegir mis equipos', upcoming: 'Próximos', recent: 'Resultados', none: 'No hay partidos esta semana.' },
  match: {
    chat: 'Chat de la afición', chatEmpty: '¡Sé el primero en comentar!', placeholder: 'Tu mensaje…', send: 'Enviar',
    loginToChat: 'Inicia sesión para participar en el chat', login: 'Iniciar sesión',
    report: 'Denunciar este mensaje', block: 'Bloquear a este usuario', delete: 'Borrar mi mensaje',
    reported: 'Gracias, el mensaje ha sido denunciado.', blocked: 'Usuario bloqueado.',
    slowDown: '¡Tranquilo! Espera unos segundos.', cancel: 'Cancelar',
    rules: 'Sé respetuoso: insultos, racismo y odio están prohibidos.', matchday: 'Jornada {{n}}',
  },
  auth: {
    signIn: 'Iniciar sesión', signUp: 'Crear cuenta', email: 'Correo', password: 'Contraseña (mín. 8 caracteres)',
    username: 'Usuario (3 a 20 caracteres)', toSignUp: '¿No tienes cuenta? Crear una', toSignIn: '¿Ya tienes cuenta? Inicia sesión',
    terms: 'Al crear una cuenta aceptas las normas de la comunidad: sin insultos, racismo, acoso ni contenido ilegal. Los mensajes denunciados pueden eliminarse y las cuentas bloquearse.',
    checkEmail: '¡Cuenta creada! Revisa tu correo para confirmar tu dirección y luego inicia sesión.',
    demo: 'Las cuentas funcionarán cuando la base de datos esté conectada.',
    badUsername: 'Usuario: 3 a 20 letras, números, "_", "." o "-".', error: 'Error: {{message}}',
  },
  profile: {
    guest: 'No has iniciado sesión.', signedInAs: 'Conectado como {{name}}', editPrefs: 'Cambiar mis deportes y equipos',
    language: 'Idioma', system: 'Idioma del teléfono', signOut: 'Cerrar sesión', deleteAccount: 'Eliminar mi cuenta',
    deleteConfirm: 'Tu cuenta y tus mensajes se eliminarán definitivamente.', delete: 'Eliminar', cancel: 'Cancelar',
    version: 'Versión {{v}}', dataSource: 'Datos de fútbol: football-data.org',
  },
};
export default es;
