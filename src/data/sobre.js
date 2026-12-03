// Textos fixos da página Sobre (features/sobre). Para mudar um texto, edite aqui.

export const HISTORIA = {
  intro:
    'Nós passamos exatamente pela rotina exaustiva de tentar equilibrar provas, trabalhos e a tentativa de manter a sanidade com:',
  // Coisas que não funcionavam (aparecem riscadas)
  tentativas: ['Agendas perdidas', 'Aplicativos cheios de botões confusos'],
  virada:
    'Foi por isso que decidimos criar a ferramenta que sempre quisemos ter — um planejador inteligente, leve e direto ao ponto.',
};

export const NOME = {
  eyebrow: 'Por trás do nome...',
  
  // Letras do nome: cada uma é a inicial de uma pessoa do projeto
  letras: ['C', 'L', 'Ʌ', 'S', 'S'],
  texto:
    'O nome class.me carrega a nossa essência: além de remeter a aulas e organização, cada letra representa a inicial de cada um de nós que deu vida a este projeto. É a nossa história transformada em tecnologia para ajudar você a conquistar seus objetivos.',
};

// Cada valor tem um número único, usado também como key na lista de cartões.
export const VALORES = {
  eyebrow: 'Nossos valores',
  titulo: 'No que acreditamos',
  itens: [
    {
      numero: '01',
      titulo: 'Estudar melhor, não mais pesado',
      texto: 'Acreditamos na constância e no equilíbrio, e não em passar horas exaustivas sem descanso.',
    },
    {
      numero: '02',
      titulo: 'Praticidade no dia a dia',
      texto: 'Menos tempo configurando a rotina e mais tempo focando no que realmente importa.',
    },
    {
      numero: '03',
      titulo: 'Autonomia',
      texto: 'Ferramentas flexíveis para você assumir o controle do seu tempo.',
    },
  ],
};

// Adicione ou remova recursos editando os objetos de "itens".
export const RECURSOS = {
  eyebrow: 'Recursos',
  titulo: 'Tudo o que você encontra no CLASS.ME',
  texto: 'Criamos um espaço completo para organizar sua jornada acadêmica em um só lugar:',
  itens: [
    {
      titulo: 'Calendário',
      texto: 'Visualize eventos, provas e entregas por mês, semana, dia ou lista.',
    },
    {
      titulo: 'Timer de estudo',
      texto: 'Mantenha o foco absoluto com contagem regressiva até a hora em que você quer terminar.',
    },
    {
      titulo: 'Tarefas',
      texto: 'Gerencie suas tarefas e marque o que já foi concluído.',
    },
    {
      titulo: 'Disciplinas',
      texto: 'Mantenha cada matéria e seus respectivos conteúdos perfeitamente organizados.',
    },
  ],
};
