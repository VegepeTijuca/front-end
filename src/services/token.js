import { gravarTexto, lerTexto } from './armazenamento';

// Só o token fica salvo (pra continuar logado depois do F5). O usuário eu busco na API.
const CHAVE = 'token';

export const lerToken = () => lerTexto(CHAVE);

// null apaga (logout)
export const gravarToken = (token) => gravarTexto(CHAVE, token);

// O JWT tem 3 partes separadas por ponto: cabeçalho.dados.assinatura.
// Só a do meio interessa: é um JSON escrito em base64. Devolve null se o formato estiver errado.
function dadosDoToken(token) {
  try {
    // JWT usa - e _ no lugar de + e /; troca de volta pro atob() entender
    const meio = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(meio));
  } catch {
    return null;
  }
}

// "exp" é a validade em segundos. Sem ela, não considero vencido (o servidor responde 401 se for)
export function tokenExpirado(token = lerToken()) {
  const exp = dadosDoToken(token)?.exp;
  return typeof exp === 'number' && exp * 1000 <= Date.now();
}

// Devolve o token se ainda vale; se venceu, apaga e devolve null
export function lerTokenValido() {
  const token = lerToken();
  if (token && tokenExpirado(token)) {
    gravarToken(null);
    return null;
  }
  return token;
}

// Id do usuário dentro do token (cada backend usa um nome: id, userId ou sub)
export function idDoToken(token = lerToken()) {
  const dados = dadosDoToken(token);
  return dados?.id ?? dados?.userId ?? dados?.sub ?? null;
}
