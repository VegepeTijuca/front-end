// Sugestões prontas. Pra mudar, edita aqui.

// Timers prontos (foco e pausa em minutos). "tempo" é a resposta de "quanto tempo por dia" que combina com ele.
export const TIMERS_SUGERIDOS = [
  { chave: 'rapido', nome: 'Rápido', foco: 15, pausa: 0, descricao: 'Uma tarefa curta, sem pausa.', tempo: 'Até 15 minutos' },
  { chave: 'pomodoro', nome: 'Pomodoro', foco: 25, pausa: 5, descricao: 'O clássico: 25 min de foco e 5 de pausa.', tempo: 'De 15 a 30 minutos' },
  { chave: 'foco50', nome: 'Foco 50/10', foco: 50, pausa: 10, descricao: 'Um bloco maior para matérias que pedem concentração.', tempo: 'De 30 a 60 minutos' },
  { chave: 'longo', nome: 'Sessão longa', foco: 90, pausa: 15, descricao: 'Para estudo profundo ou revisão de prova.', tempo: 'Mais de 1 hora' },
];

// Horário do primeiro evento de estudo, de acordo com o período do dia escolhido no setup.
export const HORARIO_POR_PERIODO = {
  Manhã: '08:00',
  Tarde: '14:00',
  Noite: '20:00',
  Madrugada: '05:00',
};

// Kits de matérias. Cada kit cria disciplinas já com os conteúdos.
// "categoria" agrupa os kits na tela de Configurações.
// "combina" lista as respostas do setup que adicionam o kit sozinho (vazio = só manual).
// Disciplinas com o mesmo nome de uma que a pessoa já tem são puladas, por isso os kits de
// vestibular usam nomes próprios, como "Matemática (ENEM)".
export const CATEGORIAS_PACOTES = [
  'Escola',
  'Vestibular e concursos',
  'Tecnologia',
  'Idiomas',
  'Carreira e desenvolvimento',
];

export const PACOTES_MATERIAS = [
  // ---------- Escola ----------
  {
    chave: 'fundamental',
    categoria: 'Escola',
    nome: 'Ensino Fundamental II (6º ao 9º ano)',
    descricao: 'Todas as matérias da escola nos anos finais do fundamental.',
    combina: [],
    materias: [
      { nome: 'Português (Fund.)', conteudos: ['Leitura e interpretação', 'Gêneros textuais', 'Classes de palavras', 'Sujeito e predicado', 'Concordância', 'Pontuação', 'Ortografia e acentuação', 'Produção de texto'] },
      { nome: 'Matemática (Fund.)', conteudos: ['Operações e números inteiros', 'Frações e decimais', 'Porcentagem', 'Razão e proporção', 'Equações do 1º grau', 'Equações do 2º grau', 'Geometria: ângulos e polígonos', 'Área e volume', 'Teorema de Pitágoras', 'Estatística básica'] },
      { nome: 'Ciências (Fund.)', conteudos: ['Corpo humano', 'Ecologia e ecossistemas', 'Matéria e energia', 'Transformações químicas', 'Terra e Universo', 'Saúde e sexualidade', 'Eletricidade', 'Genética básica'] },
      { nome: 'História (Fund.)', conteudos: ['Pré-história e Antiguidade', 'Idade Média', 'Renascimento e Reformas', 'Grandes Navegações', 'Brasil Colônia', 'Independência e Império', 'República brasileira', 'Revolução Industrial', 'Guerras mundiais'] },
      { nome: 'Geografia (Fund.)', conteudos: ['Paisagem e lugar', 'Cartografia', 'Relevo, clima e vegetação', 'Regiões do Brasil', 'População e urbanização', 'Atividades econômicas', 'Continentes e países', 'Meio ambiente'] },
      { nome: 'Inglês (Fund.)', conteudos: ['Verb to be', 'Present simple e continuous', 'Past simple', 'Vocabulário básico', 'Leitura de textos curtos'] },
      { nome: 'Artes (Fund.)', conteudos: ['Artes visuais', 'Música', 'Teatro', 'Dança', 'Arte brasileira'] },
      { nome: 'Educação Física (Fund.)', conteudos: ['Esportes coletivos', 'Esportes individuais', 'Ginástica', 'Jogos e brincadeiras', 'Saúde e movimento'] },
    ],
  },
  {
    chave: 'ensino-medio',
    categoria: 'Escola',
    nome: 'Ensino Médio completo',
    descricao: 'Todas as matérias dos três anos, com os conteúdos principais de cada uma.',
    combina: ['Ir bem na escola ou faculdade'],
    materias: [
      { nome: 'Língua Portuguesa', conteudos: ['Interpretação de texto', 'Gêneros textuais', 'Classes de palavras', 'Período simples', 'Período composto', 'Concordância verbal e nominal', 'Regência e crase', 'Pontuação', 'Figuras de linguagem', 'Variação linguística'] },
      { nome: 'Literatura', conteudos: ['Trovadorismo e Humanismo', 'Quinhentismo e Barroco', 'Arcadismo', 'Romantismo', 'Realismo e Naturalismo', 'Parnasianismo e Simbolismo', 'Pré-Modernismo', 'Modernismo no Brasil', 'Literatura contemporânea'] },
      { nome: 'Redação', conteudos: ['Estrutura dissertativo-argumentativa', 'Tese e argumentos', 'Coesão e coerência', 'Repertório sociocultural', 'Proposta de intervenção', 'Revisão e reescrita'] },
      { nome: 'Matemática', conteudos: ['Conjuntos e funções', 'Função afim e quadrática', 'Exponencial e logaritmo', 'Progressões (PA e PG)', 'Trigonometria', 'Matrizes e determinantes', 'Sistemas lineares', 'Análise combinatória', 'Probabilidade', 'Geometria plana', 'Geometria espacial', 'Geometria analítica', 'Estatística', 'Números complexos e polinômios'] },
      { nome: 'Física', conteudos: ['Cinemática', 'Leis de Newton', 'Trabalho e energia', 'Quantidade de movimento', 'Gravitação', 'Hidrostática', 'Termologia', 'Óptica', 'Ondulatória', 'Eletrostática', 'Eletrodinâmica', 'Eletromagnetismo', 'Física moderna'] },
      { nome: 'Química', conteudos: ['Estrutura atômica', 'Tabela periódica', 'Ligações químicas', 'Funções inorgânicas', 'Reações químicas', 'Estequiometria', 'Soluções', 'Termoquímica', 'Cinética química', 'Equilíbrio químico', 'Eletroquímica', 'Química orgânica'] },
      { nome: 'Biologia', conteudos: ['Citologia', 'Metabolismo energético', 'Divisão celular', 'Genética', 'Evolução', 'Ecologia', 'Fisiologia humana', 'Botânica', 'Zoologia', 'Vírus, bactérias e saúde', 'Biotecnologia'] },
      { nome: 'História', conteudos: ['Antiguidade clássica', 'Idade Média', 'Renascimento e Reformas', 'Absolutismo e Iluminismo', 'Revolução Industrial', 'Revolução Francesa', 'Brasil Colônia', 'Brasil Império', 'Brasil República', 'Era Vargas', 'Ditadura militar e redemocratização', 'Primeira e Segunda Guerra', 'Guerra Fria'] },
      { nome: 'Geografia', conteudos: ['Cartografia', 'Geologia e relevo', 'Climatologia', 'Biomas e vegetação', 'Hidrografia', 'Demografia', 'Urbanização', 'Agropecuária', 'Industrialização', 'Globalização', 'Geopolítica', 'Questões ambientais', 'Geografia do Brasil'] },
      { nome: 'Filosofia', conteudos: ['Filosofia antiga', 'Filosofia medieval', 'Filosofia moderna', 'Ética e moral', 'Política e poder', 'Teoria do conhecimento', 'Filosofia contemporânea'] },
      { nome: 'Sociologia', conteudos: ['Durkheim, Weber e Marx', 'Cultura e identidade', 'Desigualdade social', 'Trabalho e sociedade', 'Cidadania e direitos', 'Movimentos sociais', 'Mídia e indústria cultural'] },
      { nome: 'Inglês', conteudos: ['Tempos verbais', 'Verbos modais', 'Voz passiva', 'Condicionais', 'Vocabulário e falsos cognatos', 'Interpretação de textos'] },
      { nome: 'Espanhol', conteudos: ['Artigos e substantivos', 'Verbos no presente e passado', 'Heterosemánticos (falsos amigos)', 'Pronomes', 'Interpretação de textos'] },
      { nome: 'Artes', conteudos: ['Artes visuais', 'Música', 'Teatro e dança', 'Arte brasileira', 'Arte contemporânea'] },
      { nome: 'Educação Física', conteudos: ['Esportes coletivos', 'Esportes individuais', 'Lutas', 'Ginástica e dança', 'Saúde e qualidade de vida'] },
    ],
  },

  // ---------- Vestibular e concursos ----------
  {
    chave: 'enem',
    categoria: 'Vestibular e concursos',
    nome: 'ENEM completo',
    descricao: 'As quatro áreas da prova, a redação e um plano de simulados e revisão.',
    combina: ['Passar em uma prova'],
    materias: [
      { nome: 'Redação (ENEM)', conteudos: ['As 5 competências', 'Estrutura dissertativo-argumentativa', 'Repertório sociocultural', 'Proposta de intervenção completa', 'Conectivos e coesão', 'Temas que mais caem', 'Treino semanal e correção'] },
      { nome: 'Linguagens (ENEM)', conteudos: ['Interpretação de texto', 'Gêneros textuais', 'Funções da linguagem', 'Variação linguística', 'Figuras de linguagem', 'Movimentos literários', 'Artes e cultura corporal', 'Tecnologias da comunicação'] },
      { nome: 'Língua estrangeira (ENEM)', conteudos: ['Leitura e interpretação', 'Vocabulário em contexto', 'Charges, letras de música e notícias', 'Falsos cognatos'] },
      { nome: 'Matemática (ENEM)', conteudos: ['Porcentagem e juros', 'Razão, proporção e regra de três', 'Escalas e unidades de medida', 'Média, mediana e moda', 'Gráficos e tabelas', 'Probabilidade', 'Análise combinatória', 'Funções afim, quadrática e exponencial', 'Geometria plana e espacial', 'Trigonometria básica', 'Progressões'] },
      { nome: 'Física (ENEM)', conteudos: ['Cinemática', 'Leis de Newton', 'Energia e trabalho', 'Termologia', 'Óptica', 'Ondas e som', 'Circuitos elétricos', 'Eletromagnetismo', 'Hidrostática', 'Fontes de energia'] },
      { nome: 'Química (ENEM)', conteudos: ['Propriedades da matéria', 'Estequiometria', 'Soluções e concentração', 'Termoquímica', 'Equilíbrio químico', 'Eletroquímica', 'Química orgânica', 'Química ambiental', 'Radioatividade'] },
      { nome: 'Biologia (ENEM)', conteudos: ['Ecologia', 'Genética', 'Evolução', 'Citologia', 'Fisiologia humana', 'Saúde e doenças', 'Biotecnologia', 'Botânica e Zoologia'] },
      { nome: 'História (ENEM)', conteudos: ['Brasil Colônia e Império', 'República e Era Vargas', 'Ditadura e redemocratização', 'Revolução Industrial e Iluminismo', 'Guerras mundiais e Guerra Fria', 'Antiguidade e Idade Média', 'Cultura e patrimônio'] },
      { nome: 'Geografia (ENEM)', conteudos: ['Cartografia e escalas', 'Clima e biomas', 'Relevo e hidrografia', 'Urbanização', 'Agropecuária e agronegócio', 'Globalização e geopolítica', 'Questões ambientais', 'Demografia e migrações'] },
      { nome: 'Filosofia e Sociologia (ENEM)', conteudos: ['Ética e política', 'Filósofos clássicos e modernos', 'Clássicos da Sociologia', 'Cultura e diversidade', 'Cidadania e direitos humanos', 'Movimentos sociais', 'Trabalho e desigualdade'] },
      { nome: 'Simulados e revisão (ENEM)', conteudos: ['Provas anteriores por ano', 'Simulado cronometrado', 'Caderno de erros', 'Revisão espaçada', 'Cronograma semanal', 'Estratégia de prova'] },
    ],
  },
  {
    chave: 'vestibular-exatas',
    categoria: 'Vestibular e concursos',
    nome: 'Vestibular: Exatas e Engenharia',
    descricao: 'Aprofunda matemática, física e química para cursos de Engenharia, Computação e Exatas.',
    combina: [],
    materias: [
      { nome: 'Matemática avançada', conteudos: ['Funções e gráficos', 'Logaritmos e exponenciais', 'Trigonometria avançada', 'Geometria analítica', 'Números complexos', 'Polinômios', 'Análise combinatória avançada', 'Geometria espacial'] },
      { nome: 'Física para Exatas', conteudos: ['Mecânica', 'Gravitação', 'Termodinâmica', 'Óptica geométrica', 'Ondas', 'Eletromagnetismo', 'Física moderna'] },
      { nome: 'Química para Exatas', conteudos: ['Estequiometria', 'Físico-química', 'Termoquímica', 'Eletroquímica', 'Química orgânica básica'] },
      { nome: 'Resolução de provas (Exatas)', conteudos: ['Provas da Fuvest', 'Provas da Unicamp', 'Provas do ITA e IME', 'Questões discursivas', 'Gestão do tempo na prova'] },
    ],
  },
  {
    chave: 'vestibular-saude',
    categoria: 'Vestibular e concursos',
    nome: 'Vestibular: Saúde e Medicina',
    descricao: 'Foco em biologia, química e leitura científica para Medicina e cursos da saúde.',
    combina: [],
    materias: [
      { nome: 'Biologia para Saúde', conteudos: ['Citologia e bioquímica', 'Genética e hereditariedade', 'Fisiologia humana', 'Imunologia', 'Parasitologia', 'Embriologia', 'Evolução e ecologia', 'Biotecnologia'] },
      { nome: 'Química para Saúde', conteudos: ['Química orgânica', 'Bioquímica básica', 'Soluções e pH', 'Equilíbrio químico', 'Estequiometria'] },
      { nome: 'Física para Saúde', conteudos: ['Hidrostática e circulação', 'Óptica da visão', 'Termologia', 'Ondas e som', 'Radiações'] },
      { nome: 'Redação e atualidades (Saúde)', conteudos: ['Bioética', 'Saúde pública e SUS', 'Temas de ciência e tecnologia', 'Proposta de intervenção', 'Repertório científico'] },
      { nome: 'Resolução de provas (Saúde)', conteudos: ['Provas de Medicina', 'Questões discursivas', 'Gestão do tempo na prova', 'Caderno de erros'] },
    ],
  },
  {
    chave: 'concursos',
    categoria: 'Vestibular e concursos',
    nome: 'Concursos públicos: base comum',
    descricao: 'As matérias que se repetem na maioria dos editais de nível médio e superior.',
    combina: [],
    materias: [
      { nome: 'Português para concursos', conteudos: ['Interpretação de texto', 'Ortografia e acentuação', 'Classes de palavras', 'Sintaxe', 'Concordância', 'Regência e crase', 'Pontuação', 'Redação oficial'] },
      { nome: 'Raciocínio lógico-matemático', conteudos: ['Proposições e conectivos', 'Tabela-verdade', 'Equivalências lógicas', 'Argumentação e diagramas', 'Sequências', 'Porcentagem e regra de três', 'Análise combinatória', 'Probabilidade'] },
      { nome: 'Informática', conteudos: ['Hardware e software', 'Windows e Linux', 'Word e Excel', 'Internet e e-mail', 'Segurança da informação', 'Nuvem e backup'] },
      { nome: 'Direito Constitucional', conteudos: ['Princípios fundamentais', 'Direitos e garantias fundamentais', 'Organização do Estado', 'Poderes da República', 'Administração pública (art. 37)', 'Controle de constitucionalidade'] },
      { nome: 'Direito Administrativo', conteudos: ['Princípios da administração', 'Atos administrativos', 'Poderes administrativos', 'Licitações e contratos', 'Servidores públicos', 'Responsabilidade civil do Estado'] },
      { nome: 'Atualidades (concursos)', conteudos: ['Política nacional', 'Economia', 'Meio ambiente', 'Ciência e tecnologia', 'Relações internacionais'] },
      { nome: 'Questões e revisão (concursos)', conteudos: ['Provas anteriores da banca', 'Resumos e mapas mentais', 'Revisão espaçada', 'Cronograma até a prova'] },
    ],
  },

  // ---------- Tecnologia ----------
  {
    chave: 'programacao',
    categoria: 'Tecnologia',
    nome: 'Programação: do zero ao primeiro projeto',
    descricao: 'Fundamentos, web, back-end, banco de dados e boas práticas.',
    combina: ['Tecnologia'],
    materias: [
      { nome: 'Lógica de programação', conteudos: ['Variáveis e tipos', 'Operadores', 'Condicionais', 'Laços de repetição', 'Funções', 'Vetores e objetos', 'Depuração de erros'] },
      { nome: 'Fundamentos de computação', conteudos: ['Como o computador funciona', 'Sistemas operacionais', 'Redes e internet', 'Terminal e linha de comando', 'Sistemas de numeração'] },
      { nome: 'Python', conteudos: ['Sintaxe básica', 'Listas, dicionários e tuplas', 'Funções e módulos', 'Arquivos', 'Orientação a objetos', 'Bibliotecas padrão'] },
      { nome: 'Web front-end', conteudos: ['HTML semântico', 'CSS e Flexbox', 'CSS Grid e responsividade', 'JavaScript', 'DOM e eventos', 'Consumo de APIs (fetch)', 'React'] },
      { nome: 'Back-end', conteudos: ['Node.js', 'APIs REST', 'Autenticação e tokens', 'Validação de dados', 'Variáveis de ambiente', 'Deploy'] },
      { nome: 'Banco de dados', conteudos: ['Modelagem', 'SQL básico', 'Joins e relacionamentos', 'Índices', 'Bancos não relacionais'] },
      { nome: 'Estruturas de dados e algoritmos', conteudos: ['Complexidade (Big O)', 'Listas, pilhas e filas', 'Árvores e grafos', 'Busca e ordenação', 'Recursão'] },
      { nome: 'Git e GitHub', conteudos: ['Commits e branches', 'Merge e conflitos', 'Pull requests', 'Fluxo de trabalho em equipe'] },
      { nome: 'Boas práticas e testes', conteudos: ['Código limpo', 'Testes unitários', 'Revisão de código', 'Documentação'] },
    ],
  },
  {
    chave: 'dados-ia',
    categoria: 'Tecnologia',
    nome: 'Dados e Inteligência Artificial',
    descricao: 'Estatística, análise de dados e os primeiros passos em machine learning.',
    combina: [],
    materias: [
      { nome: 'Estatística para dados', conteudos: ['Média, mediana e desvio padrão', 'Distribuições', 'Probabilidade', 'Amostragem', 'Testes de hipótese', 'Correlação e regressão'] },
      { nome: 'Python para dados', conteudos: ['NumPy', 'Pandas', 'Limpeza de dados', 'Jupyter Notebook', 'Leitura de CSV e APIs'] },
      { nome: 'SQL para análise', conteudos: ['SELECT e filtros', 'Agregações e GROUP BY', 'Joins', 'Subconsultas', 'Funções de janela'] },
      { nome: 'Visualização de dados', conteudos: ['Escolha do gráfico', 'Matplotlib e Seaborn', 'Dashboards', 'Storytelling com dados'] },
      { nome: 'Machine learning', conteudos: ['Aprendizado supervisionado', 'Aprendizado não supervisionado', 'Treino, validação e teste', 'Métricas de avaliação', 'Overfitting', 'Redes neurais (introdução)'] },
    ],
  },

  // ---------- Idiomas ----------
  {
    chave: 'ingles',
    categoria: 'Idiomas',
    nome: 'Inglês completo',
    descricao: 'Gramática, vocabulário e as quatro habilidades, até a prova de proficiência.',
    combina: ['Idiomas'],
    materias: [
      { nome: 'Gramática (Inglês)', conteudos: ['Verb to be e presente simples', 'Passado simples e contínuo', 'Presente perfeito', 'Futuro (will e going to)', 'Verbos modais', 'Condicionais', 'Voz passiva', 'Discurso indireto', 'Preposições', 'Comparativos e superlativos'] },
      { nome: 'Vocabulário (Inglês)', conteudos: ['Palavras do dia a dia', 'Phrasal verbs', 'Expressões idiomáticas', 'Inglês para o trabalho', 'Falsos cognatos'] },
      { nome: 'Listening (Inglês)', conteudos: ['Podcasts', 'Séries e filmes legendados', 'Sotaques', 'Ditado'] },
      { nome: 'Speaking (Inglês)', conteudos: ['Pronúncia e fonética', 'Conversação do cotidiano', 'Apresentações', 'Entrevistas'] },
      { nome: 'Reading (Inglês)', conteudos: ['Leitura de notícias', 'Leitura de artigos', 'Estratégias de skimming e scanning', 'Livros graduados'] },
      { nome: 'Writing (Inglês)', conteudos: ['E-mails formais', 'Textos informais', 'Redação argumentativa', 'Currículo em inglês'] },
      { nome: 'Preparação para proficiência', conteudos: ['TOEFL', 'IELTS', 'Cambridge (FCE e CAE)', 'Simulados cronometrados'] },
    ],
  },
  {
    chave: 'espanhol',
    categoria: 'Idiomas',
    nome: 'Espanhol completo',
    descricao: 'Do básico à conversação, com atenção aos falsos amigos.',
    combina: [],
    materias: [
      { nome: 'Gramática (Espanhol)', conteudos: ['Artigos e substantivos', 'Presente do indicativo', 'Pretéritos', 'Futuro', 'Subjuntivo', 'Pronomes', 'Preposições', 'Ser, estar e haber'] },
      { nome: 'Vocabulário (Espanhol)', conteudos: ['Palavras do dia a dia', 'Heterosemánticos (falsos amigos)', 'Expressões comuns', 'Viagens e trabalho'] },
      { nome: 'Compreensão e conversação (Espanhol)', conteudos: ['Músicas e podcasts', 'Séries e filmes', 'Pronúncia', 'Diálogos do cotidiano'] },
      { nome: 'Leitura e escrita (Espanhol)', conteudos: ['Notícias', 'E-mails', 'Redação curta', 'Prova de proficiência (DELE)'] },
    ],
  },

  // ---------- Carreira e desenvolvimento ----------
  {
    chave: 'negocios',
    categoria: 'Carreira e desenvolvimento',
    nome: 'Gestão e empreendedorismo',
    descricao: 'Base para quem quer abrir um negócio ou gerir equipes e projetos.',
    combina: ['Negócios'],
    materias: [
      { nome: 'Empreendedorismo', conteudos: ['Ideia e validação', 'Modelo de negócio (Canvas)', 'Plano de negócios', 'MVP', 'Formalização (MEI, ME)'] },
      { nome: 'Finanças empresariais', conteudos: ['Fluxo de caixa', 'DRE e balanço', 'Precificação', 'Ponto de equilíbrio', 'Investimento e captação'] },
      { nome: 'Marketing', conteudos: ['Público-alvo e persona', 'Posicionamento', 'Marketing digital', 'Redes sociais', 'Métricas e funil'] },
      { nome: 'Vendas e negociação', conteudos: ['Prospecção', 'Argumentação', 'Contorno de objeções', 'Pós-venda', 'Negociação'] },
      { nome: 'Gestão de projetos', conteudos: ['Escopo e prazos', 'Metodologias ágeis (Scrum e Kanban)', 'Gestão de riscos', 'Comunicação com a equipe'] },
      { nome: 'Liderança e pessoas', conteudos: ['Feedback', 'Delegação', 'Motivação', 'Gestão de conflitos'] },
    ],
  },
  {
    chave: 'financas-pessoais',
    categoria: 'Carreira e desenvolvimento',
    nome: 'Finanças pessoais e investimentos',
    descricao: 'Do orçamento do mês aos primeiros investimentos.',
    combina: [],
    materias: [
      { nome: 'Organização financeira', conteudos: ['Orçamento mensal', 'Controle de gastos', 'Dívidas e cartão de crédito', 'Reserva de emergência', 'Metas financeiras'] },
      { nome: 'Investimentos', conteudos: ['Poupança e Tesouro Direto', 'CDB, LCI e LCA', 'Ações e FIIs', 'Fundos de investimento', 'Diversificação e risco', 'Previdência privada'] },
      { nome: 'Impostos e direitos', conteudos: ['Imposto de Renda', 'FGTS e 13º', 'Aposentadoria (INSS)', 'Direitos do consumidor'] },
    ],
  },
  {
    chave: 'tecnicas-estudo',
    categoria: 'Carreira e desenvolvimento',
    nome: 'Técnicas de estudo',
    descricao: 'Como estudar melhor: planejamento, memorização, foco e descanso.',
    combina: [],
    materias: [
      { nome: 'Planejamento de estudos', conteudos: ['Definir metas', 'Cronograma semanal', 'Priorização por peso e dificuldade', 'Revisão do plano a cada mês'] },
      { nome: 'Leitura e anotações', conteudos: ['Leitura ativa', 'Método Cornell', 'Resumos e fichamentos', 'Mapas mentais'] },
      { nome: 'Memorização e revisão', conteudos: ['Revisão espaçada', 'Flashcards', 'Técnica de Feynman', 'Questões de prova', 'Caderno de erros'] },
      { nome: 'Foco e procrastinação', conteudos: ['Pomodoro', 'Ambiente de estudo', 'Redução de distrações', 'Começar pelo mais difícil'] },
      { nome: 'Saúde para estudar', conteudos: ['Sono', 'Alimentação', 'Atividade física', 'Ansiedade em provas'] },
    ],
  },
  {
    chave: 'habitos',
    categoria: 'Carreira e desenvolvimento',
    nome: 'Hábitos e carreira',
    descricao: 'Rotina, comunicação e desenvolvimento profissional.',
    combina: ['Desenvolvimento pessoal', 'Mudar ou crescer na carreira'],
    materias: [
      { nome: 'Hábitos e rotina', conteudos: ['Planejamento semanal', 'Foco e deep work', 'Sono e energia', 'Construção de hábitos', 'Gestão do tempo'] },
      { nome: 'Carreira', conteudos: ['Autoconhecimento profissional', 'Currículo e LinkedIn', 'Entrevistas', 'Networking', 'Plano de carreira', 'Transição de área'] },
      { nome: 'Comunicação', conteudos: ['Falar em público', 'Escrita profissional', 'Escuta ativa', 'Apresentações'] },
      { nome: 'Inteligência emocional', conteudos: ['Autoconsciência', 'Gestão do estresse', 'Empatia', 'Resiliência'] },
    ],
  },
];

// Totais de um kit, pra mostrar "12 disciplinas · 88 conteúdos"
export function totaisDoPacote(pacote) {
  return {
    disciplinas: pacote.materias.length,
    conteudos: pacote.materias.reduce((soma, m) => soma + m.conteudos.length, 0),
  };
}
