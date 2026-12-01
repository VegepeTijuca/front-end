// Utilitários pra lidar com o localStorage do navegador.
// Cada função usa try/catch porque o localStorage pode estar bloqueado,
// indisponível em algumas abas privadas ou sem espaço suficiente.

// Lê e devolve o valor associado a uma chave como texto.
// Se a chave não existir, o localStorage normalmente devolve null.
// Em caso de erro ou bloqueio, esta função também devolve null.
export function lerTexto(chave) {
  try {
    // getItem procura o valor salvo usando o nome da chave.
    return localStorage.getItem(chave);
  } catch {
    // Não impede o restante da aplicação de continuar funcionando.
    return null;
  }
}

// Grava um valor de texto em uma chave do localStorage.
// Quando o valor recebido é null ou undefined, remove a chave em vez disso.
export function gravarTexto(chave, valor) {
  try {
    // removeItem apaga completamente a chave informada.
    if (valor == null) localStorage.removeItem(chave);
    // setItem cria a chave ou substitui o valor já existente nela.
    else localStorage.setItem(chave, valor);
  } catch {
    // Algumas situações podem impedir a gravação, como armazenamento cheio.
    // Nesse caso, o dado ficará apenas na memória da página, se houver.
    // Ao recarregar a página, esse dado não estará mais disponível.
  }
}

// Lê um valor salvo como texto e tenta transformá-lo em JSON.
// O conteúdo pode ser um objeto, uma lista, um número, um texto ou outro tipo.
// JSON.parse lança um erro quando o texto não possui formato JSON válido.
// Se não existir conteúdo ou o conteúdo estiver quebrado, devolve null.
export function lerJson(chave) {
  try {
    // Primeiro lê o texto salvo e depois tenta converter o conteúdo.
    return JSON.parse(lerTexto(chave));
  } catch {
    // JSON inválido ou erro ao acessar o localStorage deve resultar em null.
    return null;
  }
}

// Converte um valor JavaScript para texto JSON antes de salvá-lo.
// Se o valor for null ou undefined, a função remove a chave existente.
export function gravarJson(chave, valor) {
  // JSON.stringify cria a representação textual necessária para o localStorage.
  // Para valores nulos, não existe conteúdo JSON para gravar; então apaga a chave.
  gravarTexto(chave, valor == null ? null : JSON.stringify(valor));
}

// Remove todas as chaves cujo nome começa com o prefixo informado.
// Isso é útil para apagar dados relacionados a um mesmo recurso ou módulo.
export function apagarPorPrefixo(prefixo) {
  try {
    // Object.keys(localStorage) cria uma lista com todas as chaves armazenadas.
    Object.keys(localStorage)
      // Mantém somente as chaves que possuem o prefixo desejado.
      .filter((chave) => chave.startsWith(prefixo))
      // Remove uma chave por vez da lista selecionada.
      .forEach((chave) => localStorage.removeItem(chave));
  } catch {
    // Sem acesso ao localStorage, não há chaves que possam ser removidas.
  }
}
