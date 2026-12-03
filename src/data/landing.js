// Textos fixos da página inicial (features/landing). Para mudar um texto, edite aqui.

// Links do menu; cada href aponta para o id da seção correspondente na página.
export const LINKS_LANDING = [
  { label: 'Recursos', href: '#recursos' },
  { label: 'Como funciona', href: '#como-funciona' },
];

// Conteúdo principal do topo da página, incluindo selo, etiquetas e botões.
export const HERO = {
  selo: 'Planejador de estudos inteligente',
  badges: ['Cronograma adaptável', 'Timer de foco'],
  // Textos diferentes para visitantes e usuários que já estão conectados.
  botaoVisitante: 'Começar Agora Gratuitamente',
  botaoLogado: 'Ir para o painel',
};

// Cartões que apresentam os principais recursos do produto.
export const CARDS_RECURSOS = [
  {
    titulo: 'Planejamento Inteligente',
    texto: 'Crie cronogramas personalizados que se adaptam à sua rotina real, sem metas inalcançáveis.',
  },
  {
    titulo: 'Foco & Métricas',
    texto: 'Acompanhe suas horas de estudo, matérias concluídas e métricas de rendimento em gráficos visuais e simples.',
  },
  {
    titulo: 'Fim do Acúmulo de Matérias',
    texto: 'Organize revisões, prazos de provas e entregas de trabalhos para nunca mais ser pego de surpresa.',
  },
];

// Textos da seção que explica o uso do produto em três etapas.
export const COMO_FUNCIONA = {
  eyebrow: 'Como funciona',
  titulo: 'Comece em três passos',
  // Cada item representa uma etapa, com número, título e descrição.
  passos: [
    { numero: '01', titulo: 'Crie sua conta', texto: 'Cadastre-se em menos de um minuto. É grátis.' },
    { numero: '02', titulo: 'Monte sua rotina', texto: 'Cadastre suas matérias, defina seus horários e deixe o cronograma se ajustar a você.' },
    { numero: '03', titulo: 'Estude e acompanhe', texto: 'Use o timer de foco, marque tarefas como concluídas e veja seu progresso evoluir.' },
  ],
};

// Conteúdo da seção que apresenta a história e a proposta do projeto.
export const FEITO_POR_ESTUDANTES = {
  titulo: 'Feito por quem entende a vida de estudante',
  texto:
    'Sabemos o quanto é desafiador equilibrar rotina, foco e saúde mental. O Class.me não nasceu apenas para ser mais uma agenda, mas sim um parceiro para te dar autonomia e constância.',
  botao: 'Conheça Nossa História',
};

// Chamada final no rodapé, com botão adequado ao estado de login.
export const RODAPE = {
  texto: 'Crie sua conta gratuita e monte sua primeira rotina hoje.',
  botaoVisitante: 'Começar Agora Gratuitamente',
  botaoLogado: 'Acessar meu painel',
};
