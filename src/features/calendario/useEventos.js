import { useCallback, useEffect, useState } from 'react';
import {
  atualizarEvento,
  criarEvento,
  listarEventos,
  removerEvento,
} from '../../services/eventService';
import { hojeISO, separarDataHora } from '../../utils/datas';

// Tudo dos eventos do calendário: carrega, cria, edita, move, exclui e controla o modal.
// "onMudou" avisa a página quando algo muda (pro resumo se atualizar).
export default function useEventos({ onMudou } = {}) {
  const [events, setEvents] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [modal, setModal] = useState(null); // null = fechado; senão { id?, title, date, time }
  const [erroLista, setErroLista] = useState('');
  const [erroModal, setErroModal] = useState('');
  const [salvando, setSalvando] = useState(false);

  // carrega ao abrir; "cancelado" evita mexer no estado se a tela já fechou
  useEffect(() => {
    let cancelado = false;

    listarEventos()
      .then((lista) => {
        if (!cancelado) setEvents(lista);
      })
      .catch(() => {
        if (!cancelado) setErroLista('Não foi possível carregar os eventos.');
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });

    return () => {
      cancelado = true;
    };
  }, []);

  /* ---- abrir e fechar o modal ---- */
  // (useCallback: o calendário usa essas funções como dependência)

  const novoEvento = useCallback((date = hojeISO(), time = '') => {
    setErroModal('');
    setModal({ title: '', date, time });
  }, []);

  const abrirEvento = useCallback(
    (id) => {
      const found = events.find((ev) => ev.id === id);
      if (!found) return;
      const { date, time } = separarDataHora(found.start);
      setErroModal('');
      setModal({ id: found.id, title: found.title, date, time: found.allDay ? '' : time });
    },
    [events]
  );

  const fecharModal = useCallback(() => setModal(null), []);

  /* ---- mover (arrastar pra outro dia ou hora) ---- */

  // "info" vem do FullCalendar ao soltar o evento (info.revert() devolve ao lugar). Desfaz se o servidor recusar.
  async function moverEvento(info) {
    // o FullCalendar devolve o id como texto
    const original = events.find((ev) => String(ev.id) === info.event.id);
    if (!original) {
      info.revert();
      return;
    }

    const allDay = info.event.allDay; // dia todo = sem hora
    const start = allDay ? info.event.startStr.slice(0, 10) : info.event.startStr.slice(0, 16);
    const anteriores = events; // cópia pra desfazer se der erro

    setErroLista('');
    setEvents((list) => list.map((ev) => (String(ev.id) === info.event.id ? { ...ev, start, allDay } : ev)));

    try {
      const atualizado = await atualizarEvento(original.id, { title: original.title, start, allDay });
      setEvents((list) => list.map((ev) => (String(ev.id) === info.event.id ? atualizado : ev)));
      onMudou?.();
    } catch {
      info.revert();
      setEvents(anteriores);
      setErroLista('Não foi possível mover o evento.');
    }
  }

  /* ---- salvar e excluir ---- */

  async function salvarEvento({ id, title, date, time }) {
    // sem hora vira evento de dia todo
    const start = time ? `${date}T${time}` : date;
    const data = { title, start, allDay: !time };

    setSalvando(true);
    setErroModal('');
    try {
      if (id) {
        const atualizado = await atualizarEvento(id, data);
        setEvents((list) => list.map((ev) => (ev.id === id ? atualizado : ev)));
      } else {
        const novo = await criarEvento(data);
        setEvents((list) => [...list, novo]);
      }
      setModal(null);
      onMudou?.();
    } catch {
      setErroModal('Não foi possível salvar o evento. Tente novamente.');
    } finally {
      setSalvando(false);
    }
  }

  async function excluirEvento(id) {
    setSalvando(true);
    setErroModal('');
    try {
      await removerEvento(id);
      setEvents((list) => list.filter((ev) => ev.id !== id));
      setModal(null);
      onMudou?.();
    } catch {
      setErroModal('Não foi possível excluir o evento. Tente novamente.');
    } finally {
      setSalvando(false);
    }
  }

  return {
    events,
    carregando,
    erroLista,
    erroModal,
    salvando,
    modal,
    novoEvento,
    abrirEvento,
    fecharModal,
    moverEvento,
    salvarEvento,
    excluirEvento,
  };
}
