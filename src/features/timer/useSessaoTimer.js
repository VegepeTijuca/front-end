import { useEffect, useRef, useState } from 'react';
import useSessaoSalva from './useSessaoSalva';

// Lógica da sessão de estudo: contagem, foco/descanso e pausar/retomar.
// Gravar a sessão pra sobreviver ao F5 é do useSessaoSalva. Não conhece o formulário: os dados chegam por iniciar().
export default function useSessaoTimer() {
  const [fim, setFim] = useState(null); // quando a fase termina (ms); null = parado
  const [pausado, setPausado] = useState(false);
  const [restante, setRestante] = useState(0); // ms que faltam
  const [finalizado, setFinalizado] = useState(false);
  const [objetivo, setObjetivo] = useState('');
  const [focoMin, setFocoMin] = useState(0);
  const [pausaDepois, setPausaDepois] = useState(0); // minutos de descanso após cada foco
  const [emPausa, setEmPausa] = useState(false); // true no descanso
  const transicaoRef = useRef(false); // evita começar a próxima fase duas vezes

  const iniciado = fim !== null;

  // Restaura a sessão que estava rodando antes do F5.
  function recuperar(sessao) {
    const agora = Date.now();
    setObjetivo(sessao.objetivo);
    setFocoMin(sessao.focoMin);
    setPausaDepois(sessao.pausaDepois);
    setEmPausa(sessao.emPausa);
    setFim(sessao.fim ?? agora);
    setPausado(sessao.pausado);
    setRestante(sessao.pausado ? sessao.restante : Math.max(0, sessao.fim - agora));
    setFinalizado(!sessao.pausado && sessao.fim !== null && sessao.fim <= agora);
  }

  const salva = useSessaoSalva({ aoRecuperar: recuperar });

  // A cada segundo recalcula (fim - agora) em vez de subtrair 1s, para não atrasar com a aba em segundo plano.
  useEffect(() => {
    if (!iniciado || pausado || finalizado) return;

    const id = setInterval(() => {
      const falta = fim - Date.now();
      if (falta <= 0) {
        setRestante(0);
        setFinalizado(true);
      } else {
        setRestante(falta);
      }
    }, 1000);

    return () => clearInterval(id);
  }, [iniciado, pausado, finalizado, fim]);

  // exibe a fase atual no título da aba
  const tituloFase = emPausa ? 'Descanso' : objetivo;
  useEffect(() => {
    if (!iniciado || !tituloFase) return;
    const anterior = document.title;
    document.title = tituloFase;
    return () => {
      document.title = anterior;
    };
  }, [iniciado, tituloFase]);

  // Começa uma fase (foco ou descanso) e a grava como sessão ativa. "extras" são os dados do ciclo.
  function comecar(nomeFase, alvo, extras) {
    setFim(alvo);
    setRestante(alvo - Date.now());
    setPausado(false);
    setFinalizado(false);
    transicaoRef.current = false;

    salva.criar({ nome: nomeFase, fim: alvo, ...extras });
  }

  // Primeiro foco, com dados já validados (em minutos).
  function iniciar({ objetivo: novoObjetivo, foco, pausa }) {
    setObjetivo(novoObjetivo);
    setFocoMin(foco);
    setPausaDepois(pausa);
    setEmPausa(false);
    comecar(novoObjetivo, Date.now() + foco * 60000, {
      objetivo: novoObjetivo,
      focoMin: foco,
      pausaDepois: pausa,
      emPausa: false,
    });
  }

  // foco -> descanso -> foco...
  function alternarFase() {
    const proximaEmPausa = !emPausa;
    const minutos = proximaEmPausa ? pausaDepois : focoMin;
    if (!(minutos > 0)) return;

    setEmPausa(proximaEmPausa);
    comecar(proximaEmPausa ? 'Pausa' : objetivo, Date.now() + minutos * 60000, {
      objetivo,
      focoMin,
      pausaDepois,
      emPausa: proximaEmPausa,
    });
  }

  // Ao fim da fase, alterna sozinho se houver descanso; sem descanso (0 min), fica "Concluído".
  useEffect(() => {
    if (!finalizado || !iniciado || pausaDepois <= 0 || transicaoRef.current) return;
    transicaoRef.current = true;
    alternarFase();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finalizado, iniciado, pausaDepois]);

  function pausar() {
    // recalcula agora para não perder até 1s
    const falta = Math.max(0, fim - Date.now());
    setRestante(falta);
    setPausado(true);
    salva.atualizar({ pausado: true, restante: falta });
  }

  function retomar() {
    const novoFim = Date.now() + restante;
    setFim(novoFim);
    setPausado(false);
    salva.atualizar({ pausado: false, fim: novoFim });
  }

  function encerrar() {
    salva.apagar();

    setFim(null);
    setPausado(false);
    setFinalizado(false);
    setRestante(0);
    setObjetivo('');
    setFocoMin(0);
    setPausaDepois(0);
    setEmPausa(false);
  }

  return {
    carregando: salva.carregando,
    aviso: salva.aviso,
    iniciado,
    fim,
    pausado,
    restante,
    finalizado,
    objetivo,
    emPausa,
    iniciar,
    pausar,
    retomar,
    encerrar,
  };
}
