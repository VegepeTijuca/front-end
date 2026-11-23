import { apagarPorPrefixo, gravarJson, gravarTexto, lerJson, lerTexto } from './armazenamento';
import { dataISO } from '../utils/datas';

// Modo visitante: usa o app sem conta, com os dados salvos neste navegador (ver mockApi.js).
// Troca pra false quando a API estiver no ar: o botão "Entrar sem conta" some.
export const PERMITIR_VISITANTE = true;

const CHAVE_FLAG = 'classme:visitante'; // guarda "1" quando está no modo visitante
const PREFIXO_DADOS = 'classme:local:'; // começo do nome de tudo que o visitante salva

export const USUARIO_VISITANTE = { name: 'Visitante', role: 'Modo visitante' };

export function ehVisitante() {
  return PERMITIR_VISITANTE && lerTexto(CHAVE_FLAG) === '1';
}

export const ativarVisitante = () => gravarTexto(CHAVE_FLAG, '1');
export const desativarVisitante = () => gravarTexto(CHAVE_FLAG, null);

// Lê o que foi salvo. Se não existe, grava o valor de inicial() e devolve ele
export function lerLocal(nome, inicial) {
  const salvo = lerJson(PREFIXO_DADOS + nome);
  if (salvo !== null) return salvo;

  const valor = inicial();
  gravarLocal(nome, valor);
  return valor;
}

export const gravarLocal = (nome, valor) => gravarJson(PREFIXO_DADOS + nome, valor);

// Apaga tudo do visitante (botão em Configurações)
export const apagarDadosLocais = () => apagarPorPrefixo(PREFIXO_DADOS);

// Id único pros itens criados aqui: "local-" + hora + contador
let contador = 0;
export const novoIdLocal = () => `local-${Date.now().toString(36)}-${++contador}`;

// Hoje + N dias, em 'AAAA-MM-DD' (com hora: 'AAAA-MM-DDTHH:mm')
export function dataRelativa(dias, hora = '') {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  return hora ? `${dataISO(d)}T${hora}` : dataISO(d);
}
