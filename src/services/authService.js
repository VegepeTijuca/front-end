import api from './api';
import { gravarToken, idDoToken } from './token';

// envia as credenciais e recebe um token de login
export async function login(credenciais) {
  // Aguarda a resposta da API e separa o objeto de dados da resposta.
  const { data } = await api.post('login', credenciais);

  // Verifica se a API devolveu o token antes de continuar o login.
  if (!data?.token) throw new Error('A API não devolveu o token no login.');

  // Guarda o token no navegador para autenticar as próximas requisições.
  gravarToken(data.token);

  // Retorna os dados recebidos
  return data;
}

// POST /users: envia os dados para registrar um novo usuário.
export async function registrar(dados) {
  // Faz a requisição de criação do usuário na API.
  const { data } = await api.post('users', dados);

  // Retorna a resposta da API ao componente que chamou esta função.
  return data;
}

// Busca os dados atualizados do usuário logado diretamente na API.
export async function perfil() {
  // Obtém o ID do usuário decodificando o token armazenado no navegador.
  const id = idDoToken();

  // Se não houver um ID válido no token, informa que não há usuário logado.
  if (id == null) return null;

  // Busca o usuário pelo ID obtido a partir do token.
  const { data } = await api.get(`users/${id}`);

  // Algumas APIs retornam o usuário dentro de "user"; o fallback aceita o objeto direto.
  return data?.user ?? data;
}

// GET /users: solicita a lista completa de usuários cadastrados.
export async function listarUsuarios() {
  // Faz a requisição e aguarda a resposta da API.
  const { data } = await api.get('users');

  // Retorna a lista ou qualquer estrutura de dados fornecida pela API.
  return data;
}
