import axios from 'axios';
import { lerToken } from './token';
import { instalarMock } from './mockApi';

// Endereço do backend: vem do .env (VITE_API_URL), senão usa o da rede da escola
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://10.20.120.15:4001',
  timeout: 10000,
});

// No modo visitante, quem responde é o mock (mockApi.js)
instalarMock(api);

// Todo pedido sai com o token de login, se tiver
api.interceptors.request.use((config) => {
  const token = lerToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Erro do axios -> texto pra mostrar na tela. "padrao" vale quando o servidor não explica
export function mensagemErro(err, padrao = 'Algo deu errado.') {
  // sem "response": nem chegou no servidor (rede caiu, servidor desligado, timeout)
  if (!err?.response) {
    return err?.code === 'ECONNABORTED'
      ? 'O servidor demorou demais para responder.'
      : 'Não foi possível conectar ao servidor. Verifique se o backend está rodando.';
  }
  // o backend manda a mensagem em lugares diferentes, tenta cada um
  const corpo = err.response.data;
  const erro = corpo?.error;
  if (typeof erro === 'string') return erro;
  if (typeof corpo?.message === 'string') return corpo.message;
  return erro?.message ?? padrao;
}

export default api;
