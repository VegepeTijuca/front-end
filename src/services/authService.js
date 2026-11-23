import api from './api';
import { gravarToken, idDoToken } from './token';

// POST /login -> { token, user? }. Só o token fica guardado no navegador.
export async function login(credenciais) {
  const { data } = await api.post('login', credenciais);
  if (!data?.token) throw new Error('A API não devolveu o token no login.');

  gravarToken(data.token);
  return data;
}

// POST /users -> usuário criado (pode ou não devolver token)
export async function registrar(dados) {
  const { data } = await api.post('users', dados);
  return data;
}

// Usuário logado, buscado na API a cada vez. O id vem de dentro do token.
export async function perfil() {
  const id = idDoToken();
  if (id == null) return null;
  const { data } = await api.get(`users/${id}`);
  return data?.user ?? data;
}

// GET /users
export async function listarUsuarios() {
  const { data } = await api.get('users');
  return data;
}
