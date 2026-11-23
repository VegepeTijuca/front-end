// Atalhos do localStorage com try/catch, que ele pode falhar (aba anônima, cheio, bloqueado)

// Lê um texto (null se não existe ou foi bloqueado)
export function lerTexto(chave) {
  try {
    return localStorage.getItem(chave);
  } catch {
    return null;
  }
}

// Grava um texto; null apaga a chave
export function gravarTexto(chave, valor) {
  try {
    if (valor == null) localStorage.removeItem(chave);
    else localStorage.setItem(chave, valor);
  } catch {
    // sem localStorage o dado some ao recarregar, tudo bem
  }
}

// Lê um JSON salvo (null se não existe ou está quebrado)
export function lerJson(chave) {
  try {
    return JSON.parse(lerTexto(chave));
  } catch {
    return null;
  }
}

export function gravarJson(chave, valor) {
  gravarTexto(chave, valor == null ? null : JSON.stringify(valor));
}

// Apaga todas as chaves que começam com o prefixo
export function apagarPorPrefixo(prefixo) {
  try {
    Object.keys(localStorage)
      .filter((chave) => chave.startsWith(prefixo))
      .forEach((chave) => localStorage.removeItem(chave));
  } catch {
    // sem localStorage, nada pra apagar
  }
}
