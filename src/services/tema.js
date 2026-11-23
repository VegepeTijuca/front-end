import { gravarTexto, lerTexto } from './armazenamento';

// Aparência escolhida neste navegador: 'claro', 'escuro' ou 'auto' (segue o sistema).
const CHAVE = 'classme:tema';
export const TEMAS = ['claro', 'escuro', 'auto'];

const valido = (tema) => (TEMAS.includes(tema) ? tema : 'auto');

// fica em memória também, pra funcionar mesmo se o navegador bloquear o localStorage
let atual = valido(lerTexto(CHAVE));
const ouvintes = new Set();
const avisar = () => ouvintes.forEach((ouvinte) => ouvinte());

export const lerTema = () => atual;

export function gravarTema(tema) {
  atual = valido(tema);
  gravarTexto(CHAVE, atual);
  avisar();
}

// Quem usa é o useSyncExternalStore. Também acompanha mudanças feitas em outra aba.
export function assinarTema(ouvinte) {
  ouvintes.add(ouvinte);
  const aoMudarStorage = (e) => {
    if (e.key !== CHAVE) return;
    atual = valido(e.newValue);
    avisar();
  };
  window.addEventListener('storage', aoMudarStorage);
  return () => {
    ouvintes.delete(ouvinte);
    window.removeEventListener('storage', aoMudarStorage);
  };
}
