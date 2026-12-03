import { useCallback, useMemo, useState } from 'react';
import FullCalendar, { useCalendarController } from '@fullcalendar/react';

// CSS do FullCalendar
import '@fullcalendar/react/skeleton.css'; // base, sempre necessário
import '@fullcalendar/react/themes/monarch/theme.css';
import '@fullcalendar/react/themes/monarch/palettes/purple.css';

import ModalEvento from './ModalEvento';
import BarraControles from './BarraControles';
import PainelEventos from './PainelEventos';
import useEventos from './useEventos';
import useAlturaCalendario from './useAlturaCalendario';
import { COR_EVENTO, COR_EVENTO_ESCURO, FORMATO_HORA, LOCALE, PLUGINS } from './config';
import { QUEBRA_TEXTO, classeDoEvento, renderEvento } from './eventoVisual';
import Alerta from '../../ui/Alerta';
import { MOBILE_QUERY } from '../../hooks/useMediaQuery';
import useTema from '../../hooks/useTema';
import { dataISO, separarDataHora } from '../../utils/datas';

// Calendário completo. "expandido" é a versão da página /calendario; "onMudou" avisa quando um evento muda.
export default function Calendario({ expandido = false, onMudou }) {
  // controle remoto do calendário (próximo, hoje, visão...), usado na barra de cima
  const controller = useCalendarController();
  const eventos = useEventos({ onMudou });
  const { events, novoEvento, abrirEvento } = eventos;
  const altura = useAlturaCalendario(expandido);

  // data do seletor "Ir para a data", acompanha o calendário
  const [dataIr, setDataIr] = useState(() => dataISO(new Date()));

  function irParaData(valor) {
    if (!valor) return;
    setDataIr(valor);
    // abre a visão Dia: no mês, um dia do mês atual não mudava nada na tela
    controller.changeView('timeGridDay');
    controller.gotoDate(valor);
  }

  function irParaHoje() {
    controller.today();
    setDataIr(dataISO(new Date()));
  }

  // no celular começa na lista da semana (a função no useState roda só na primeira vez)
  const [initialView] = useState(() => (window.matchMedia(MOBILE_QUERY).matches ? 'listWeek' : 'dayGridMonth'));

  // clicou num dia: abre o modal com a data (e a hora, se foi numa faixa de hora)
  const aoClicarDia = useCallback(
    (info) => {
      const { date, time } = separarDataHora(info.dateStr);
      novoEvento(date, time);
    },
    [novoEvento]
  );

  // clicou num evento: edita
  const aoClicarEvento = useCallback((info) => abrirEvento(info.event.id), [abrirEvento]);

  // mudou o período: se a data do seletor saiu da tela, mostra o início do período
  const aoMudarPeriodo = (arg) => {
    setDataIr((atual) => {
      const d = new Date(`${atual}T00:00:00`);
      return d >= arg.start && d < arg.end ? atual : dataISO(arg.start);
    });
  };

  // põe a cor em cada evento sem mexer nos dados salvos
  const { escuro } = useTema();
  const eventosColoridos = useMemo(
    () => events.map((ev) => ({ ...ev, color: escuro ? COR_EVENTO_ESCURO : COR_EVENTO })),
    [events, escuro]
  );

  const { modal } = eventos; // dados do evento aberto no modal (ou null)

  return (
    <div className={expandido ? 'grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]' : 'min-w-0'}>
      <section className="min-w-0 overflow-hidden rounded-[28px] bg-white p-4 shadow-[0_10px_40px_rgba(15,23,42,0.08)] sm:p-6">
        <BarraControles
          controller={controller}
          dataIr={dataIr}
          onIrParaData={irParaData}
          onHoje={irParaHoje}
          expandido={expandido}
          onNovo={() => novoEvento()}
        />

        <Alerta className="mb-4 animate-pop">{eventos.erroLista}</Alerta>

        <div className={`transition-opacity duration-300 ${eventos.carregando ? 'opacity-60' : 'opacity-100'}`}>
          <FullCalendar
            controller={controller}
            plugins={PLUGINS}
            locale={LOCALE}
            colorScheme={escuro ? 'dark' : 'light'} // também vale para o popover "+ mais", que fica fora do app
            initialView={initialView}
            headerToolbar={false}
            navLinks
            nowIndicator
            editable
            eventDurationEditable={false}
            fixedWeekCount={false}
            
            // expandido: mostra quantos eventos couberem no dia e o resto vira "+ mais"
            dayMaxEvents={expandido ? true : 3}
            height={expandido ? altura : 'auto'}
            scrollTime="07:00:00"
            eventTimeFormat={FORMATO_HORA}
            slotHeaderFormat={FORMATO_HORA}
            events={eventosColoridos}
            eventClass={classeDoEvento}
            eventInnerClass={QUEBRA_TEXTO}
            eventContent={renderEvento}
            datesSet={aoMudarPeriodo}
            dateClick={aoClicarDia}
            eventClick={aoClicarEvento}
            eventDrop={eventos.moverEvento}
          />
        </div>
      </section>

      {expandido && <PainelEventos events={events} onAbrir={abrirEvento} onNovo={() => novoEvento()} />}

      {modal && (
        // a key recria o formulário ao abrir outro evento
        <ModalEvento
          key={modal.id ?? `${modal.date}-${modal.time}`}
          inicial={modal}
          onSalvar={eventos.salvarEvento}
          onExcluir={eventos.excluirEvento}
          onFechar={eventos.fecharModal}
          erro={eventos.erroModal}
          salvando={eventos.salvando}
        />
      )}
    </div>
  );
}
