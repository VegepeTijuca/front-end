import api from './api';

export async function criarConteudo(dados) {
  const { data } = await api.post('conteudos', dados);
  return data;
}

export async function listarConteudos(disciplina_id) {
  const { data } = await api.get('conteudos', {
    params: disciplina_id ? { disciplina_id } : {},
  });

  // Algumas versões da API ignoram o filtro da query. O filtro local garante
  // que cada card mostre somente os conteúdos vinculados à sua disciplina.
  if (disciplina_id == null) return data;

  const idAlvo = String(disciplina_id);
  return (Array.isArray(data) ? data : []).filter((conteudo) => {
    const idDisciplina =
      conteudo.disciplina_id ??
      conteudo.disciplinaId ??
      conteudo.disciplina?.id ??
      conteudo.disciplina?._id;

    return idDisciplina != null && String(idDisciplina) === idAlvo;
  });
}

export async function atualizarConteudo(id, dados) {
  const { data } = await api.put(`conteudos/${id}`, dados);
  return data;
}

export async function removerConteudo(id) {
  await api.delete(`conteudos/${id}`);
}
