import api from './api';

// Respostas do setup inicial.
//   PUT /usuarios/me/preferencias  { area, areaOutro?, objetivo, tempo, periodo }
//   GET /usuarios/me/preferencias  (404 se ainda não existe)
export async function salvarPreferencias(respostas) {
  const { data } = await api.put('usuarios/me/preferencias', respostas);
  return data;
}

// Lê as preferências salvas. 404 vira {}; outros erros (rede, 500, 401) passam pra frente
export async function lerPreferencias() {
  try {
    const { data } = await api.get('usuarios/me/preferencias');
    return data ?? {};
  } catch (err) {
    if (err?.response?.status === 404) return {};
    throw err;
  }
}
