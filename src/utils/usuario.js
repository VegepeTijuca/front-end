// Nome pra mostrar (a API manda "name" ou "username"; vazio vira "Usuário")
export function nomeDe(user) {
  return (user?.name ?? user?.username ?? '').trim() || 'Usuário';
}
