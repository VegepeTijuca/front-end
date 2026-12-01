import { useEffect, useRef, useState } from 'react';
import { listarTimers } from '../../services/timerService';
import { PAUSA_PADRAO, inputParaMinutos, minutosParaInput } from './tempo';

// Estado do formulário "Iniciar estudos": objetivo, durações, atalhos e janela de timers.
// "bloqueado" = true enquanto não é hora de aplicar o timer padrão (carregando ou sessão rodando).
export default function useFormTimer({ bloqueado }) {
  const [objetivo, setObjetivo] = useState('');
  const [foco, setFoco] = useState(''); // duração do foco, em 'HH:mm'
  const [pausa, setPausa] = useState(PAUSA_PADRAO); // duração do descanso, em 'HH:mm'
  const [erro, setErro] = useState('');
  const [timers, setTimers] = useState([]);
  const [escolhido, setEscolhido] = useState(null); // id (ou chave) do atalho selecionado
  const [modalAberto, setModalAberto] = useState(false);
  const padraoAplicado = useRef(false); // o timer padrão só é aplicado uma vez

  useEffect(() => {
    let cancelado = false;
    listarTimers()
      .then((lista) => !cancelado && setTimers(lista))
      .catch(() => {}); // sem timers salvos o formulário usa os sugeridos
    return () => {
      cancelado = true;
    };
  }, []);

  function usarTimer(timer) {
    setEscolhido(timer.id ?? timer.chave);
    setFoco(minutosParaInput(timer.foco));
    setPausa(minutosParaInput(timer.pausa ?? 0));
  }

  // Preenche o formulário com o timer padrão, se houver (uma vez só).
  useEffect(() => {
    if (padraoAplicado.current || bloqueado) return;
    const padrao = timers.find((timer) => timer.padrao);
    if (!padrao) return;
    padraoAplicado.current = true;
    usarTimer(padrao);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timers, bloqueado]);

  // Ao fechar o modal, recarrega os atalhos (podem ter sido criados ou apagados lá).
  function fecharModal() {
    setModalAberto(false);
    listarTimers()
      .then((lista) => {
        setTimers(lista);
        // se o timer selecionado foi apagado, desmarca
        setEscolhido((atual) => (lista.some((timer) => timer.id === atual) ? atual : null));
      })
      .catch(() => {});
  }

  // Editar as durações manualmente desmarca o atalho.
  function mudarFoco(valor) {
    setFoco(valor);
    setEscolhido(null);
  }

  function mudarPausa(valor) {
    setPausa(valor);
    setEscolhido(null);
  }

  // Retorna { objetivo, foco, pausa } em minutos, ou null se algo for inválido (o erro fica visível).
  function validar() {
    const minutosFoco = inputParaMinutos(foco);
    const minutosPausa = inputParaMinutos(pausa);

    if (!Number.isFinite(minutosFoco) || minutosFoco <= 0 || !Number.isFinite(minutosPausa)) {
      setErro('Informe uma duração de foco e de descanso válida.');
      return null;
    }

    setErro('');
    return { objetivo: objetivo.trim(), foco: minutosFoco, pausa: minutosPausa };
  }

  function limpar() {
    setObjetivo('');
    setFoco('');
    setPausa(PAUSA_PADRAO);
    setEscolhido(null);
  }

  return {
    objetivo,
    setObjetivo,
    foco,
    pausa,
    erro,
    timers,
    escolhido,
    modalAberto,
    abrirModal: () => setModalAberto(true),
    fecharModal,
    usarTimer,
    mudarFoco,
    mudarPausa,
    validar,
    limpar,
  };
}
