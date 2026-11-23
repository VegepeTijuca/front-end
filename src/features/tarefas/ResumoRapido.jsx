import { useEffect, useState } from 'react';
import { listarEventos } from '../../services/eventService';
import { listarTarefas } from '../../services/tarefaService';
import { Calendar, CircleCheck, SquareCheckBig } from 'lucide-react';
import { hojeISO } from '../../utils/datas';

// Cartões de resumo do topo: eventos de hoje, tarefas pendentes e concluídas.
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

  // sem dado, mostra "–" no lugar do número
  const hoje = eventos ? eventos.filter((ev) => ev.start.slice(0, 10) === hojeISO()).length : '–';
  const pendentes = tarefas ? tarefas.filter((t) => !t.done).length : '–';
  const concluidas = tarefas ? tarefas.filter((t) => t.done).length : '–';
  const progresso = tarefas && tarefas.length > 0 ? Math.round((concluidas / tarefas.length) * 100) : 0;

  // dados de cada cartão; o JSX embaixo só repete esse molde
  const cartoes = [
    { Icone: Calendar, rotulo: 'Eventos hoje', valor: hoje, detalhe: 'no calendário' },
    { Icone: SquareCheckBig, rotulo: 'Tarefas a fazer', valor: pendentes, detalhe: 'ainda pendentes' },
    { Icone: CircleCheck, rotulo: 'Concluídas', valor: concluidas, detalhe: tarefas ? `${progresso}% do total` : '' },
  ];

  return (
    <section aria-label="Resumo do dia" className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {cartoes.map((c, i) => (
        <div
          key={c.rotulo}
          style={{ animationDelay: `${i * 70}ms` }}
          className="animate-fade-up rounded-[22px] border-t-4 border-brand bg-white px-5 py-4 shadow-[0_10px_40px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
        >
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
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
