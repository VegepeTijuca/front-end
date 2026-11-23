import { useEffect, useState } from 'react';
import { listarEventos } from '../../services/eventService';
import { listarTarefas } from '../../services/tarefaService';
import { Calendar, CircleCheck, SquareCheckBig } from 'lucide-react';
import { hojeISO } from '../../utils/datas';

// Cartões de resumo do topo: eventos de hoje, o que falta fazer e o que já foi concluído (tarefas + eventos).
// "versao" muda quando algo é criado ou editado, e os números são buscados de novo.
export default function ResumoRapido({ versao = 0 }) {
  // null = ainda não chegou (ou deu erro)
  const [eventos, setEventos] = useState(null);
  const [tarefas, setTarefas] = useState(null);

  useEffect(() => {
    let cancelado = false; // evita mexer no estado se a tela já saiu
    // se a busca falhar, o número fica "–"
    listarEventos().then((l) => !cancelado && setEventos(l)).catch(() => !cancelado && setEventos(null));
    listarTarefas().then((l) => !cancelado && setTarefas(l)).catch(() => !cancelado && setTarefas(null));
    return () => {
      cancelado = true;
    };
  }, [versao]);

  // sem dado (ainda carregando ou deu erro), mostra "–" no lugar do número
  const pronto = Boolean(eventos && tarefas);
  const hoje = hojeISO();

  // evento de hoje em diante ainda "vai acontecer"; o que já passou conta como concluído
  const eventosHoje = pronto ? eventos.filter((ev) => ev.start.slice(0, 10) === hoje).length : '–';
  const eventosFuturos = pronto ? eventos.filter((ev) => ev.start.slice(0, 10) >= hoje).length : 0;
  const eventosPassados = pronto ? eventos.length - eventosFuturos : 0;

  const pendentes = pronto ? tarefas.filter((t) => !t.done).length + eventosFuturos : '–';
  const concluidas = pronto ? tarefas.filter((t) => t.done).length + eventosPassados : '–';

  // porcentagem sobre tudo (tarefas + eventos)
  const total = pronto ? tarefas.length + eventos.length : 0;
  const progresso = total > 0 ? Math.round((concluidas / total) * 100) : 0;

  // dados de cada cartão; o JSX embaixo só repete esse molde
  const cartoes = [
    { Icone: Calendar, rotulo: 'Eventos hoje', valor: eventosHoje, detalhe: 'no calendário' },
    { Icone: SquareCheckBig, rotulo: 'A fazer', valor: pendentes, detalhe: 'tarefas e eventos pendentes' },
    { Icone: CircleCheck, rotulo: 'Concluídas', valor: concluidas, detalhe: pronto ? `${progresso}% do total` : '' },
  ];

  return (
    <section aria-label="Resumo do dia" className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
      {cartoes.map((c, i) => (
        <div
          key={c.rotulo}
          style={{ animationDelay: `${i * 70}ms` }}
          className="animate-fade-up rounded-[22px] border-t-4 border-brand bg-white px-5 py-4 shadow-[0_10px_40px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
        >
          <p className="flex items-center gap-1.5 break-words text-xs font-semibold uppercase tracking-wide text-slate-600">
            <c.Icone className="h-4 w-4 shrink-0 text-brand" />
            {c.rotulo}
          </p>
          <p className="mt-1 text-4xl font-bold tabular-nums text-navy">{c.valor}</p>
          <p className="text-xs text-slate-600">{c.detalhe}</p>
        </div>
      ))}
    </section>
  );
}
