import api from './api';

// Tarefa do backend -> formato do app (o id pode vir como id ou _id)
function deApi(t) {
  return {
    id: t.id ?? t._id,
    name: t.name,
    done: Boolean(t.done),
  };
}

export async function listarTarefas() {
  const { data } = await api.get('/tarefas');
  return data.map(deApi);
}

export async function criarTarefa(name) {
  const { data } = await api.post('/tarefas', { name });
  return deApi(data);
}

export async function atualizarTarefa(id, patch) {
  const { data } = await api.put(`/tarefas/${id}`, patch);
  return deApi(data);
}

export async function removerTarefa(id) {
  await api.delete(`/tarefas/${id}`);
}
