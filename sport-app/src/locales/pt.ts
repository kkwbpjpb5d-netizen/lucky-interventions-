import type fr from './fr';

const pt: typeof fr = {
  sports: { football: 'Futebol', basketball: 'Basquete', tennis: 'Tênis', rugby: 'Rúgbi', handball: 'Handebol', f1: 'Fórmula 1' },
  onboarding: {
    welcome: 'Bem-vindo ao Tribune',
    tagline: 'Os placares dos seus times e o chat da torcida, no mundo inteiro.',
    start: 'Vamos lá',
    pickSports: 'Quais esportes você acompanha?',
    soon: 'Em breve',
    next: 'Próximo',
    pickTeams: 'Escolha seus times',
    pickTeamsHint: 'Toque numa liga para ver os times.',
    skip: 'Pular',
    done: 'Concluir',
    selected_one: '{{count}} time escolhido',
    selected_other: '{{count}} times escolhidos',
  },
  tabs: { matches: 'Jogos', myTeams: 'Meus times', profile: 'Perfil' },
  matches: {
    yesterday: 'Ontem', today: 'Hoje', tomorrow: 'Amanhã',
    empty: 'Nenhum jogo nesse dia.',
    live: 'AO VIVO', halftime: 'INTERVALO', finished: 'Encerrado', postponed: 'Adiado', cancelled: 'Cancelado',
    demo: 'Modo demo: dados de exemplo',
    error: 'Não foi possível carregar os jogos. Verifique sua conexão.',
  },
  myTeams: { empty: 'Você ainda não escolheu nenhum time.', choose: 'Escolher meus times', upcoming: 'Próximos', recent: 'Resultados', none: 'Nenhum jogo nesta semana.' },
  match: {
    chat: 'Chat da torcida', chatEmpty: 'Seja o primeiro a comentar!', placeholder: 'Sua mensagem…', send: 'Enviar',
    loginToChat: 'Entre para participar do chat', login: 'Entrar',
    report: 'Denunciar esta mensagem', block: 'Bloquear este usuário', delete: 'Apagar minha mensagem',
    reported: 'Obrigado, a mensagem foi denunciada.', blocked: 'Usuário bloqueado.',
    slowDown: 'Calma! Espere alguns segundos.', cancel: 'Cancelar',
    rules: 'Seja respeitoso: insultos, racismo e ódio são proibidos.', matchday: 'Rodada {{n}}',
  },
  auth: {
    signIn: 'Entrar', signUp: 'Criar conta', email: 'E-mail', password: 'Senha (mín. 8 caracteres)',
    username: 'Apelido (3 a 20 caracteres)', toSignUp: 'Não tem conta? Criar uma', toSignIn: 'Já tem conta? Entrar',
    terms: 'Ao criar uma conta você aceita as regras da comunidade: sem insultos, racismo, assédio ou conteúdo ilegal. Mensagens denunciadas podem ser removidas e contas banidas.',
    checkEmail: 'Conta criada! Confira seu e-mail para confirmar o endereço e depois entre.',
    demo: 'As contas vão funcionar quando o banco de dados estiver conectado.',
    badUsername: 'Apelido: 3 a 20 letras, números, "_", "." ou "-".', error: 'Erro: {{message}}',
  },
  profile: {
    guest: 'Você não está conectado.', signedInAs: 'Conectado como {{name}}', editPrefs: 'Alterar meus esportes e times',
    language: 'Idioma', system: 'Idioma do telefone', signOut: 'Sair', deleteAccount: 'Excluir minha conta',
    deleteConfirm: 'Sua conta e suas mensagens serão excluídas definitivamente.', delete: 'Excluir', cancel: 'Cancelar',
    version: 'Versão {{v}}', dataSource: 'Dados de futebol: football-data.org',
  },
};
export default pt;
