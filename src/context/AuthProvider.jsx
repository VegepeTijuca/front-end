import { useCallback, useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import { perfil } from '../services/authService';
import { gravarToken, lerTokenValido, tokenExpirado } from '../services/token';
import { ativarVisitante, desativarVisitante, ehVisitante, USUARIO_VISITANTE } from '../services/visitante';
import { limparSetupPendente } from '../services/setupPendente';
import { AuthContext } from './AuthContext';

// Guarda quem está logado e oferece entrar/sair para o app todo (use pelo hook useAuth).

// No modo visitante não existe token de verdade: este valor fixo só marca "está dentro".
const TOKEN_VISITANTE = 'visitante';

export default function AuthProvider({ children }) {
  // Estado inicial lido do navegador, para o login sobreviver ao F5.
  const [token, setToken] = useState(() => (ehVisitante() ? TOKEN_VISITANTE : lerTokenValido()));
  const [user, setUser] = useState(() => (ehVisitante() ? USUARIO_VISITANTE : null));

  // useCallback mantém a mesma função entre renders, pra não disparar os efeitos abaixo à toa.
  const entrarVisitante = useCallback(() => {
    limparSetupPendente();
    gravarToken(null);
    ativarVisitante();
    setToken(TOKEN_VISITANTE);
    setUser(USUARIO_VISITANTE);
  }, []);

  const entrar = useCallback((novoToken, usuario = null) => {
    gravarToken(novoToken);
    setToken(novoToken);
    setUser(usuario);
  }, []);

  // Mescla campos novos no usuário atual (ex.: setup_completed depois do setup)
  const atualizarUsuario = useCallback((parcial) => {
    setUser((atual) => ({ ...atual, ...parcial }));
  }, []);

  const sair = useCallback(() => {
    limparSetupPendente();
    desativarVisitante();
    gravarToken(null);
    setToken(null);
    setUser(null);
  }, []);

  // Se o servidor responder 401 (não autorizado), o token é inválido ou venceu: faz logout.
  // Exceção: o 401 de uma tentativa de login/cadastro só significa senha errada.
  useEffect(() => {
    const id = api.interceptors.response.use(
      (resposta) => resposta,
      (err) => {
        const url = err.config?.url ?? '';
        const ehLoginOuCadastro = /^\/?(login|users)(\/|$)/.test(url) && err.config?.method !== 'get';
        if (err.response?.status === 401 && !ehLoginOuCadastro) sair();
        return Promise.reject(err); // o erro continua chegando a quem fez a chamada
      }
    );
    return () => api.interceptors.response.eject(id); // remove o interceptor ao desmontar
  }, [sair]);

  // Token com data de validade: confere a cada 30s e faz logout quando vencer, mesmo com o app aberto.
  useEffect(() => {
    if (!token || token === TOKEN_VISITANTE) return;
    const checar = () => tokenExpirado(token) && sair();
    checar();
    const id = setInterval(checar, 30000);
    return () => clearInterval(id);
  }, [token, sair]);

  // Tem token (ex.: depois de um F5) mas ainda não temos o usuário: busca na API.
  // "cancelado" evita atualizar o estado se o componente sair da tela antes da resposta chegar.
  useEffect(() => {
    if (!token || user) return;
    let cancelado = false;
    perfil()
      .then((dados) => {
        if (!cancelado && dados) setUser(dados);
      })
      .catch(() => {
        // se for 401, o interceptor acima já faz o logout
      });
    return () => {
      cancelado = true;
    };
  }, [token, user]);

  // useMemo evita recriar este objeto a cada render (senão toda tela que usa useAuth redesenharia à toa).
  const valor = useMemo(
    () => ({ token, user, autenticado: Boolean(token), visitante: token === TOKEN_VISITANTE, entrar, entrarVisitante, sair, atualizarUsuario }),
    [token, user, entrar, entrarVisitante, sair, atualizarUsuario]
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
