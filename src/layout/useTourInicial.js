import { useCallback, useState } from 'react';
import { gravarTexto } from '../services/armazenamento';
import { idDoToken } from '../services/token';

// Uma chave por usuário (id do token): o tour abre no primeiro acesso de cada pessoa.
const chaveTour = (idUsuario) => `classme:tour-visto:${idUsuario}`;

// Apaga a marca de "já viu": o tour abre de novo no próximo carregamento
export const reiniciarTour = (idUsuario) => gravarTexto(chaveTour(idUsuario), null);

// Sem localStorage não dá pra lembrar, então conta como já visto (melhor não mostrar do que repetir).
function tourJaVisto(idUsuario) {
  try {
    return localStorage.getItem(chaveTour(idUsuario)) === '1';
  } catch {
    return true;
  }
}

// Abre o tour sozinho no primeiro acesso, só depois do usuário carregar.
export default function useTourInicial({ user, token }) {
  const idUsuario = idDoToken(token);
  const [fechadoPara, setFechadoPara] = useState(null); // id de quem fechou nesta sessão

  const aberto = Boolean(user) && idUsuario != null && fechadoPara !== idUsuario && !tourJaVisto(idUsuario);

  // fecha e anota que esse usuário já viu
  const fechar = useCallback(() => {
    setFechadoPara(idUsuario);
    try {
      localStorage.setItem(chaveTour(idUsuario), '1');
    } catch {
      // sem localStorage só vale até recarregar a página
    }
  }, [idUsuario]);

  return { aberto, fechar };
}
