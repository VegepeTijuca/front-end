// Uma linha da lista: caixa de marcar, nome e botão de excluir.
// "indice" escalona a animação de entrada (máx. 8).
export default function ItemTarefa({ tarefa, indice, onAtualizar, onRemover }) {
  return (
    <li
      style={{ animationDelay: `${Math.min(indice, 8) * 50}ms` }}
      className={`flex min-h-16 animate-fade-up items-center gap-4 rounded-xl border px-5 py-3 sm:px-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
        tarefa.done
          ? 'border-slate-300 bg-slate-100 text-slate-600'
          : 'border-slate-200 bg-slate-50/60 text-slate-800'
      }`}
    >
      <button
        type="button"
        // botão com role="checkbox": leitor de tela anuncia como caixa de marcar
        role="checkbox"
        aria-checked={tarefa.done}
        aria-label={
          tarefa.done ? `Desmarcar "${tarefa.name}"` : `Marcar "${tarefa.name}" como concluída`
        }
        onClick={() => onAtualizar(tarefa.id, { done: !tarefa.done })}
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-md border ${
          tarefa.done ? 'border-brand bg-brand text-white' : 'border-slate-400 bg-white'
        }`}
      >
        {tarefa.done && (
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {/* texto riscado e apagado quando concluída */}
      <span className={`min-w-0 flex-1 break-words text-base font-semibold ${tarefa.done ? 'text-slate-500 line-through' : ''}`}>
        {tarefa.name}
      </span>

      <button
        type="button"
        onClick={() => onRemover(tarefa.id)}
        aria-label={`Excluir "${tarefa.name}"`}
        title="Excluir"
        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
      >
        <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 6h12M8 6V4h4v2M6 6l1 10h6l1-10M9 9v4M11 9v4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </li>
  );
}
