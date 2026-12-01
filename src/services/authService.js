import api from './api';
import { gravarToken, idDoToken } from './token';

// Envia as credenciais e guarda o token que a API devolve
export async function login(credenciais) {
  const { data } = await api.post('login', credenciais);
  if (!data?.token) throw new Error('A API não devolveu o token no login.');

  gravarToken(data.token);
  return data;
}

// Cadastra um novo usuário (POST /users)
export async function registrar(dados) {
  const { data } = await api.post('users', dados);
  return data;
}

// Busca o usuário logado na API (o id vem do token). Devolve null se não houver login.
export async function perfil() {
  const id = idDoToken();
  if (id == null) return null;

  const { data } = await api.get(`users/${id}`);
  // a API pode mandar { user: {...} } ou o objeto direto
  return data?.user ?? data;
}

// Lista todos os usuários (GET /users)
export async function listarUsuarios() {
  const { data } = await api.get('users');
  return data;
}
