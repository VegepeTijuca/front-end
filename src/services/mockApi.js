import axios from 'axios';
import { ehVisitante, gravarLocal, lerLocal, novoIdLocal } from './visitante';

// API de mentira pro modo visitante: responde lendo e gravando no localStorage.
// Fora do modo visitante, a requisição segue normal pro servidor.

// Lista salva de uma coleção (começa vazia)
const colecao = (nome) => lerLocal(nome, () => []);

// Resposta no mesmo formato que o axios devolveria
function resposta(config, status, data) {
  return { data, status, statusText: String(status), headers: {}, config, request: {} };
}

// Erro com "response", que é onde o resto do app procura a mensagem
function falha(config, status, mensagem) {
  const erro = new Error(mensagem);
  erro.config = config;
  erro.response = resposta(config, status, { error: mensagem });
  return Promise.reject(erro);
}

// Corpo da requisição já como objeto (o axios às vezes entrega texto)
function corpo(config) {
  if (!config.data) return {};
  try {
    return typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
  } catch {
    return {};
  }
}

// Monta o "servidor" de uma coleção (criar, listar, editar, apagar).
// Devolve uma resposta, null (item não existe) ou undefined (método não suportado).
// Opções: aoCriar mexe no item antes de salvar, filtro usa os ?params da listagem,
// aoRemover roda depois de apagar.
function crud(nome, { aoCriar = (item) => item, filtro, aoRemover } = {}) {
  return (config, id, metodo) => {
    const lista = colecao(nome);
    const dados = corpo(config);

    // GET sem id: listar
    if (metodo === 'get' && id == null) {
      const itens = filtro ? lista.filter((item) => filtro(item, config.params ?? {})) : lista;
      return resposta(config, 200, itens);
    }

    // POST sem id: criar
    if (metodo === 'post' && id == null) {
      const novo = aoCriar({ ...dados, id: novoIdLocal() });
      gravarLocal(nome, [...lista, novo]);
      return resposta(config, 201, novo);
    }

    // daqui pra baixo precisa de um item que já existe
    const atual = lista.find((item) => String(item.id) === String(id));
    if (!atual) return null;

    if (metodo === 'put') {
      const novo = { ...atual, ...dados, id: atual.id }; // o id nunca muda
      gravarLocal(nome, lista.map((item) => (item === atual ? novo : item)));
      return resposta(config, 200, novo);
    }

    if (metodo === 'delete') {
      gravarLocal(nome, lista.filter((item) => item !== atual));
      aoRemover?.(atual);
      return resposta(config, 204, null);
    }

    return undefined;
  };
}

// Uma entrada por recurso que o app usa
const rotas = {
  disciplinas: crud('disciplinas', {
    // apagar a disciplina leva os conteúdos junto
    aoRemover: (disciplina) =>
      gravarLocal(
        'conteudos',
        colecao('conteudos').filter((c) => String(c.disciplina_id) !== String(disciplina.id))
      ),
  }),
  conteudos: crud('conteudos', {
    // aceita "disciplina_id" também, só por garantia
    aoCriar: ({ disciplina_id, ...conteudo }) => ({
      ...conteudo,
      disciplina_id: conteudo.disciplina_id ?? disciplina_id,
    }),
    // ?disciplina_id=... lista só os conteúdos daquela disciplina
    filtro: (conteudo, params) =>
      params.disciplina_id == null || String(conteudo.disciplina_id) === String(params.disciplina_id),
  }),
  tarefas: crud('tarefas', { aoCriar: (tarefa) => ({ done: false, ...tarefa }) }),
  eventos: crud('eventos'),
  timers: crud('timers'),
};

// Descobre o que a requisição pediu e responde
function responder(config) {
  const caminho = String(config.url ?? '').replace(/^\/+/, '').split('?')[0]; // "tarefas/3"
  const [recurso, id] = caminho.split('/'); // "tarefas" e "3"
  const metodo = (config.method ?? 'get').toLowerCase();

  if (rotas[recurso]) {
    const r = rotas[recurso](config, id, metodo);
    if (r === null) return falha(config, 404, 'Item não encontrado (modo visitante).');
    if (r) return Promise.resolve(r);
  }

  // preferências do setup: um objeto só, sem lista
  if (caminho === 'usuarios/me/preferencias') {
    if (metodo === 'put') {
      gravarLocal('preferencias', corpo(config));
      return Promise.resolve(resposta(config, 200, corpo(config)));
    }
    return Promise.resolve(resposta(config, 200, lerLocal('preferencias', () => ({}))));
  }

  // visitante não tem conta
  if (recurso === 'login' || recurso === 'users') {
    return falha(config, 403, 'Login e cadastro precisam do backend. Você está no modo visitante.');
  }

  return falha(config, 404, `Rota "${caminho}" não existe no modo visitante.`);
}

// Troca o "adaptador" do axios (quem de fato envia a requisição) por um que decide:
// visitante responde aqui mesmo, o resto usa o adaptador original.
export function instalarMock(api) {
  const original = api.defaults.adapter;
  api.defaults.adapter = (config) => (ehVisitante() ? responder(config) : axios.getAdapter(original)(config));
}
