import { gravarTexto, lerTexto } from './armazenamento';

// Cadastro novo = setup obrigatório. O backend nem sempre devolve "setup_completed" no cadastro,
// então marcamos aqui no navegador até o setup ser concluído (ou pulado).
const CHAVE = 'classme:setup-pendente';

export const marcarSetupPendente = () => gravarTexto(CHAVE, '1');
export const limparSetupPendente = () => gravarTexto(CHAVE, null);
export const setupPendente = () => lerTexto(CHAVE) === '1';

// true se a pessoa ainda precisa passar pelo setup. Visitante nunca precisa.
export function precisaDeSetup(user, visitante = false) {
  if (visitante) return false;
  if (user?.setup_completed === false) return true;
  return user?.setup_completed !== true && setupPendente();
}
