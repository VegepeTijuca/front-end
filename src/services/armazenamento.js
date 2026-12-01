// Funções pra mexer no localStorage sem quebrar o app: ele pode estar bloqueado
// (aba privada, configuração do navegador) ou cheio, por isso tudo aqui usa try/catch.

// Devolve o texto salvo na chave, ou null se não existir ou não der pra acessar.
export function lerTexto(chave) {
  try {
    return localStorage.getItem(chave);
  } catch {
    return null;
  }
}

// Grava o texto na chave. Com null/undefined, remove a chave.
export function gravarTexto(chave, valor) {
  try {
    if (valor == null) localStorage.removeItem(chave);
    else localStorage.setItem(chave, valor);
  } catch {
    // bloqueado ou cheio: o app segue funcionando, mas o dado não fica salvo
  }
}

// Lê e converte o JSON salvo. Devolve null se não existir ou estiver inválido.
export function lerJson(chave) {
  try {
    return JSON.parse(lerTexto(chave));
  } catch {
    return null;
  }
}

// Salva o valor como JSON. Com null/undefined, remove a chave.
export function gravarJson(chave, valor) {
  gravarTexto(chave, valor == null ? null : JSON.stringify(valor));
}

// Remove todas as chaves que começam com o prefixo (ex.: tudo de um mesmo módulo)
export function apagarPorPrefixo(prefixo) {
  try {
    Object.keys(localStorage)
      .filter((chave) => chave.startsWith(prefixo))
      .forEach((chave) => localStorage.removeItem(chave));
  } catch {
    // sem acesso ao localStorage, não tem o que apagar
  }
}
