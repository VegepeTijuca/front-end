import api from './api';

export async function criarDisciplina(dados) {
  const { data } = await api.post('disciplinas', dados);
  return data;
}

export async function listarDisciplinas() {
  const { data } = await api.get('disciplinas');
  return data;
}

export async function atualizarDisciplina(id, dados) {
  const { data } = await api.put(`disciplinas/${id}`, dados);
  return data;
}

export async function removerDisciplina(id) {
  await api.delete(`disciplinas/${id}`);
}
