// Regras do cadastro. Devolve a lista de mensagens de erro (vazia = tudo certo).
export function validarCadastro({ name, email, password }, confirmacaoSenha) {
  const erros = [];

  if (!name.trim()) {
    erros.push('Por favor, insira um nome de usuário.');
  }
  // algo@algo.algo, sem espaços
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    erros.push('Por favor, insira um e-mail válido.');
  }
  if (password.length < 6) {
    erros.push('A senha deve ter pelo menos 6 caracteres.');
  }
  if (password !== confirmacaoSenha) {
    erros.push('As senhas não conferem.');
  }
  // precisa ter minúscula, maiúscula e número (cada (?=.*...) confere uma exigência)
  if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
    erros.push('A senha deve conter pelo menos uma letra maiúscula, uma letra minúscula e um número.');
  }

  return erros;
}
