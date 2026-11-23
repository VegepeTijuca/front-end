import api from './api';
import { gravarJson, gravarTexto, lerJson, lerTexto } from './armazenamento';
import { idDoToken } from './token';

const ROTA = 'timers';

// O timer "padrão" só fica neste navegador (uma chave por usuário)
const chavePadrao = () => `classme:timer-padrao:${idDoToken() ?? 'anonimo'}`;
const lerPadrao = () => lerTexto(chavePadrao());
const gravarPadrao = (id) => gravarTexto(chavePadrao(), id == null ? null : String(id));

// Timer do backend (tempo_ativo, tempo_pausa) -> formato do app
function deApi(t) {
  const id = t.id ?? t._id;
  return {
    id,
    nome: t.name,
    foco: Number(t.tempo_ativo),
    pausa: Number(t.tempo_pausa ?? 0),
    padrao: lerPadrao() === String(id),
  };
}

// Lista os timers salvos
export async function listarTimers() {
  const { data } = await api.get(ROTA);
  return data.map(deApi);
}

// Cria um timer (foco e pausa em minutos)
export async function criarTimer({ nome, foco, pausa = 0 }) {
  const { data } = await api.post(ROTA, {
    name: nome,
    tempo_ativo: foco,
    tempo_pausa: pausa,
  });
  return deApi(data);
}

// Apaga o timer e, se era o padrão, tira a marca
export async function removerTimer(id) {
  await api.delete(`${ROTA}/${id}`);
  if (lerPadrao() === String(id)) gravarPadrao(null);
}

// Marca o padrão (null desmarca)
export async function definirTimerPadrao(id) {
  gravarPadrao(id);
}

// Sessão em andamento: o backend não tem rota pra isso, então fica no navegador (por usuário).
// É o que faz o timer continuar depois de um F5.

const chaveSessao = () => `classme:sessao-ativa:${idDoToken() ?? 'anonimo'}`;
const lerSessao = () => lerJson(chaveSessao());
const gravarSessao = (sessao) => gravarJson(chaveSessao(), sessao);

// Sessão que está rodando (null se não tem)
export async function buscarSessaoAtiva() {
  const s = lerSessao();
  if (!s) return null;
  return {
    id: s.id,
    nome: s.nome,
    fim: s.fim ?? null,
    pausado: Boolean(s.pausado),
    restante: Number(s.restante ?? 0),
    // dados do ciclo foco/descanso (sessão antiga não tem, vira valor padrão)
    objetivo: s.objetivo ?? (s.nome === 'Pausa' ? '' : s.nome),
    focoMin: Number(s.focoMin ?? 0),
    pausaDepois: Number(s.pausaDepois ?? 0),
    emPausa: Boolean(s.emPausa),
  };
}

// Cria a sessão (troca a anterior). "contexto" leva o resto do ciclo: objetivo, focoMin, pausaDepois, emPausa
export async function criarSessao({ nome, fim, ...contexto }) {
  const sessao = { id: String(Date.now()), nome, fim, pausado: false, restante: 0, ...contexto };
  gravarSessao(sessao);
  return sessao;
}

// Muda só alguns campos (pausado, restante, fim...)
export async function atualizarSessao(id, mudancas) {
  const atual = lerSessao();
  if (atual?.id === id) gravarSessao({ ...atual, ...mudancas });
}

export async function removerSessao(id) {
  if (lerSessao()?.id === id) gravarSessao(null);
}
