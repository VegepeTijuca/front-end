import api from './api';
import { gravarJson, lerJson } from './armazenamento';
import { idDoToken } from './token';

// Respostas do setup inicial.
//   PUT /usuarios/me/preferencias  { area, areaOutro?, objetivo, tempo, periodo }
//   GET /usuarios/me/preferencias  (404 se ainda não existe)
//
// Além da API, guardamos uma cópia neste navegador (uma por usuário). Assim as preferências
// aparecem no Perfil mesmo que o backend ainda não tenha essa rota ou esteja fora do ar.

const chaveLocal = () => `classme:preferencias:${idDoToken() ?? 'atual'}`;

// Alguns backends embrulham o objeto ({ preferencias: {...} }); aceita os dois formatos
function desembrulhar(data) {
  if (!data || typeof data !== 'object') return {};
  return data.preferencias ?? data.preferences ?? data;
}

const temResposta = (prefs) => Boolean(prefs && Object.keys(prefs).length > 0);

// Salva na API e, de qualquer jeito, no navegador. Só lança se a API falhar E não der pra guardar nada.
export async function salvarPreferencias(respostas) {
  gravarJson(chaveLocal(), respostas); // a cópia local vem primeiro: nunca se perde
  try {
    const { data } = await api.put('usuarios/me/preferencias', respostas);
    return data;
  } catch (err) {
    if (import.meta.env.DEV) console.warn('Preferências salvas só neste navegador (a API não aceitou):', err?.message);
    return respostas;
  }
}

// Marca o setup como concluído no usuário logado (o backend sabe quem é pelo token).
//   PATCH /users/setup/concluir  ->  { message, setup_completed: true }
export async function concluirSetup() {
  const { data } = await api.patch('users/setup/concluir');
  return data;
}

// Lê as preferências: a API manda; se ela não tiver nada (404, vazio ou fora do ar), usa a cópia local.
export async function lerPreferencias() {
  const local = lerJson(chaveLocal());
  try {
    const { data } = await api.get('usuarios/me/preferencias');
    const doServidor = desembrulhar(data);
    if (temResposta(doServidor)) return doServidor;
    return temResposta(local) ? local : {};
  } catch (err) {
    if (temResposta(local)) return local;
    if (err?.response?.status === 404) return {};
    throw err;
  }
}
