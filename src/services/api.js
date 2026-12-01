import axios from 'axios';
import { lerToken } from './token';
import { instalarMock } from './mockApi';

const api = axios.create({
  baseURL: 'http://10.20.120.15:4001',
  timeout: 10000,
});

// No modo visitante o mock responde as requisições, então dá pra usar o site sem o backend
instalarMock(api);

// Anexa o token em toda requisição, quando existe
api.interceptors.request.use((config) => {
  const token = lerToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Tira uma mensagem legível de um erro do axios. "padrao" entra quando o servidor não manda nenhuma.
export function mensagemErro(err, padrao = 'Algo deu errado.') {
  // sem "response": timeout, rede fora ou servidor indisponível
  if (!err?.response) {
    return err?.code === 'ECONNABORTED'
      ? 'O servidor demorou para responder.'
      : 'Não foi possível conectar ao servidor.';
  }

  const corpo = err.response.data;
  const erro = corpo?.error; // alguns endpoints mandam a mensagem dentro de "error"

  if (typeof erro === 'string') return erro;
  if (typeof corpo?.message === 'string') return corpo.message;
  return erro?.message ?? padrao;
}

export default api;
