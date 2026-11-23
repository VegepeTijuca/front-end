import { useEffect, useRef, useState } from 'react';
import { listarTimers } from '../../services/timerService';
import { PAUSA_PADRAO, inputParaMinutos, minutosParaInput } from './tempo';

// Estado do formulário "Iniciar estudos": objetivo, durações, atalhos e janela de timers.
// "bloqueado" = true enquanto não é hora de aplicar o timer padrão (carregando ou sessão rodando).
export default function useFormTimer({ bloqueado }) {
  const [objetivo, setObjetivo] = useState(''); // o que a pessoa vai estudar
  const [foco, setFoco] = useState(''); // duração do foco, em 'HH:mm'
  const [pausa, setPausa] = useState(PAUSA_PADRAO); // duração do descanso, em 'HH:mm'
  const [erro, setErro] = useState('');
  const [timers, setTimers] = useState([]); // timers salvos pelo usuário
  const [escolhido, setEscolhido] = useState(null); // id (ou chave) do atalho selecionado
  const [modalAberto, setModalAberto] = useState(false);
  const padraoAplicado = useRef(false); // o timer padrão só é aplicado uma vez

  // Carrega os timers salvos.
  useEffect(() => {
    let cancelado = false;
    listarTimers()
      .then((lista) => !cancelado && setTimers(lista))
      .catch(() => {}); // sem timers salvos o formulário usa os sugeridos
    return () => {
      cancelado = true;
    };
  }, []);

  // Preenche o formulário com um timer (salvo ou sugerido).
  function usarTimer(timer) {
    setEscolhido(timer.id ?? timer.chave);
    setFoco(minutosParaInput(timer.foco));
    setPausa(minutosParaInput(timer.pausa ?? 0));
  }

  // Se existe um timer padrão, já deixa o formulário preenchido com ele (uma vez só).
  useEffect(() => {
    if (padraoAplicado.current || bloqueado) return;
    const padrao = timers.find((timer) => timer.padrao);
    if (!padrao) return;
    padraoAplicado.current = true;
    usarTimer(padrao);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timers, bloqueado]);

  // Ao fechar a janela de timers, recarrega os atalhos (a pessoa pode ter criado ou apagado).
  function fecharModal() {
    setModalAberto(false);
    listarTimers()
      .then((lista) => {
        setTimers(lista);
        // se o timer selecionado foi apagado, tira a seleção
        setEscolhido((atual) => (lista.some((timer) => timer.id === atual) ? atual : null));
      })
      .catch(() => {});
  }

  // Mexer na mão nas durações desmarca o atalho (já não é mais aquele timer).
  function mudarFoco(valor) {
    setFoco(valor);
    setEscolhido(null);
  }

  function mudarPausa(valor) {
    setPausa(valor);
    setEscolhido(null);
  }

  // Confere os campos. Devolve { objetivo, foco, pausa } (minutos) ou null, mostrando o erro.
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

  // Volta tudo ao começo (chamado ao encerrar a sessão).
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
