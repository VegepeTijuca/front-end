import { useMemo } from 'react';
import { Bell, Calendar, Clock } from 'lucide-react';
import { FAIXAS } from './faixas';
import { horaDe, inicioDoDia, paraData, rotuloDoDia } from '../../utils/datas';

// Cartãozinho com ícone e número (Hoje, 7 dias, Total)
function Resumo({ rotulo, valor, Icone }) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-slate-50 px-4 py-3 text-center text-navy">
      <Icone className="mb-1 h-5 w-5" />
      <p className="text-2xl font-bold tabular-nums text-navy">{valor}</p>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{rotulo}</p>
    </div>
  );
}

// Um evento da lista: dia/mês, título e quando acontece. "indice" escalona a animação de entrada.
function ItemEvento({ ev, data, indice, onAbrir }) {
  return (
    <li className="animate-fade-up" style={{ animationDelay: `${indice * 40}ms` }}>
      <button
        type="button"
        onClick={() => onAbrir(ev.id)}
        className="flex w-full items-start gap-3 rounded-2xl border border-slate-100 px-3 py-2.5 text-left transition hover:-translate-y-0.5 hover:border-brand/40 hover:bg-brand/5 hover:shadow-sm"
      >
        <span
          aria-hidden="true"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-center leading-none text-white"
        >
          <span>
            <span className="block text-base font-bold">{data.getDate()}</span>
            <span className="block text-[10px] font-semibold uppercase">
              {data.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')}
            </span>
          </span>
        </span>
        <span className="min-w-0">
          <span className="block break-words text-sm font-semibold leading-snug text-slate-800">{ev.title}</span>
          <span className="block text-xs text-slate-600">
            {rotuloDoDia(data)} · {ev.allDay ? 'Dia todo' : horaDe(data)}
          </span>
        </span>
      </button>
    </li>
  );
}

// Painel do lado da página expandida: contadores, próximos eventos e legenda dos ícones.
export default function PainelEventos({ events, onAbrir, onNovo }) {
  // só refaz a conta quando a lista de eventos muda
  const { hoje, semana, proximos } = useMemo(() => {
    const comeco = inicioDoDia(new Date());
    const fimDaSemana = new Date(comeco);
    fimDaSemana.setDate(fimDaSemana.getDate() + 7);

    // só eventos de hoje pra frente, do mais próximo pro mais distante
    const futuros = events
      .map((ev) => ({ ev, data: paraData(ev.start) }))
      .filter(({ data }) => data >= comeco)
      .sort((a, b) => a.data - b.data);

    return {
      // zera a hora pra comparar só o dia
      hoje: futuros.filter(({ data }) => inicioDoDia(data) - comeco === 0).length,
      semana: futuros.filter(({ data }) => data < fimDaSemana).length,
      proximos: futuros.slice(0, 8), // mostra só os 8 primeiros
    };
  }, [events]);

  return (
    <aside className="space-y-5 rounded-[28px] bg-white p-5 shadow-[0_10px_40px_rgba(15,23,42,0.08)] sm:p-6">
      <div className="grid grid-cols-3 gap-3">
        <Resumo rotulo="Hoje" valor={hoje} Icone={Bell} />
        <Resumo rotulo="7 dias" valor={semana} Icone={Clock} />
        <Resumo rotulo="Total" valor={events.length} Icone={Calendar} />
      </div>

      <div>
        <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">Próximos eventos</h3>

        {proximos.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 px-4 py-8 text-center">
            <p className="text-sm text-slate-500">Nenhum evento por vir.</p>
            <button
              type="button"
              onClick={onNovo}
              className="mt-3 text-sm font-semibold text-brand hover:underline"
            >
              Criar um evento
            </button>
          </div>
        ) : (
          <ul className="space-y-2">
            {proximos.map(({ ev, data }, i) => (
              <ItemEvento key={ev.id} ev={ev} data={data} indice={i} onAbrir={onAbrir} />
            ))}
          </ul>
        )}
      </div>

      <ul className="space-y-1 text-xs text-slate-600">
        {Object.values(FAIXAS).map(({ texto, Icone }) => (
          <li key={texto} className="flex items-center gap-2">
            <Icone className="h-3.5 w-3.5" /> {texto}
          </li>
        ))}
      </ul>

      <p className="text-xs leading-relaxed text-slate-600">
        Dica: clique em um dia para criar um evento e arraste um evento para mudar a data.
      </p>
    </aside>
  );
}
