import { useEffect, useRef, useState } from 'react';
import {
  atualizarSessao,
  buscarSessaoAtiva,
  criarSessao,
  removerSessao,
} from '../../services/timerService';

// quando não dá pra gravar a sessão, o timer segue funcionando
const AVISO_SYNC =
  'Não foi possível salvar a sessão. O timer continua funcionando, mas pode não ser lembrado ao recarregar.';

// Guarda a sessão de estudo no armazenamento pra ela sobreviver ao F5: grava, atualiza, apaga e recupera.
// Não conta tempo nem conhece foco/descanso (isso é do useSessaoTimer).
// "aoRecuperar" recebe a sessão que estava rodando quando a página abre.
export default function useSessaoSalva({ aoRecuperar }) {
  const [carregando, setCarregando] = useState(true);
  const [aviso, setAviso] = useState('');

  // Promessa com o id da sessão salva (null se falhou). Atualizar e apagar se encadeiam nela,
  // então chegam na API em ordem.
  const sessaoRef = useRef(Promise.resolve(null));

  // guarda a versão mais recente do callback sem refazer o efeito de abrir
  const aoRecuperarRef = useRef(aoRecuperar);
  useEffect(() => {
    aoRecuperarRef.current = aoRecuperar;
  });

  // ao abrir, busca a sessão que estava rodando
  useEffect(() => {
    let cancelado = false;

    buscarSessaoAtiva()
      .then((sessao) => {
        if (cancelado || !sessao) return;
        sessaoRef.current = Promise.resolve(sessao.id);
        aoRecuperarRef.current(sessao);
      })
      .catch(() => {
        if (!cancelado) setAviso('Não foi possível carregar sua sessão de estudo.');
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });

    return () => {
      cancelado = true;
    };
  }, []);

  // roda uma operação na sessão salva, na fila; se falhar, só avisa
  function sincronizar(operacao) {
    sessaoRef.current = sessaoRef.current.then(async (id) => {
      if (!id) return id;
      try {
        await operacao(id);
        setAviso('');
      } catch {
        setAviso(AVISO_SYNC);
      }
      return id;
    });
  }

  // grava uma sessão nova; ela substitui a antiga
  function criar(dados) {
    sessaoRef.current = criarSessao(dados)
      .then((sessao) => {
        setAviso('');
        return sessao.id;
      })
      .catch(() => {
        setAviso(AVISO_SYNC);
        return null;
      });
  }

  // muda campos da sessão salva (pausar, retomar)
  function atualizar(mudancas) {
    sincronizar((id) => atualizarSessao(id, mudancas));
  }

  // apaga a sessão salva
  function apagar() {
    sincronizar((id) => removerSessao(id));
    sessaoRef.current = sessaoRef.current.then(() => null);
  }

  return { carregando, aviso, criar, atualizar, apagar };
}
