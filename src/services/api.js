// Importa o axios, que é a biblioteca usada para enviar requisições HTTP ao servidor.
import axios from 'axios';
// Importa a função responsável por recuperar o token de login salvo no navegador.
import { lerToken } from './token';
// Importa a configuração das respostas falsas usadas pelo modo visitante.
import { instalarMock } from './mockApi';

// Cria uma instância do axios com as configurações compartilhadas por todos os pedidos.
const api = axios.create({
  // Define o endereço base do backend usado pela aplicação.
  baseURL: 'http://10.20.120.15:4001',
  // Cancela o pedido caso o servidor demore mais de dez segundos para responder.
  timeout: 10000,
});

// Se a aplicação estiver no modo visitante, instala o mock para responder às requisições.
// Pra consultar site sem o backend
instalarMock(api);

// Configura um interceptor que é executado antes de cada pedido ser enviado.
api.interceptors.request.use((config) => {
  // Busca o token de autenticação armazenado pelo sistema de login.
  const token = lerToken();
  // Quando existe um token, envia-o no cabeçalho Authorization.
  // "Bearer" informa ao servidor que o valor é um token de acesso.
  if (token) config.headers.Authorization = `Bearer ${token}`;
  // Retorna a configuração para que o axios prossiga com o pedido.
  return config;
});

// erros do axios
// O parâmetro "padrao" é usado somente quando o servidor não envia uma mensagem conhecida.
export function mensagemErro(err, padrao = 'Algo deu errado.') {
  // Quando não existe uma resposta, o servidor não respondeu ou a conexão falhou.
  if (!err?.response) {
    // Identifica timeout usando o código específico enviado pelo axios.
    return err?.code === 'ECONNABORTED'
      ? 'O servidor demorou para responder.'
      // Essa mensagem é usada para erros de rede ou servidor indisponível.
      : 'Não foi possível conectar ao servidor.';
  }

  // Guarda o corpo da resposta em uma variável para facilitar o acesso.
  const corpo = err.response.data;
  // Também verifica se o erro é enviado dentro da propriedade "error".
  const erro = corpo?.error;

  if (typeof erro === 'string') return erro;
  if (typeof corpo?.message === 'string') return corpo.message;
  return erro?.message ?? padrao;
}

// Exporta a instância configurada para ser usada por outros serviços da aplicação.
export default api;
