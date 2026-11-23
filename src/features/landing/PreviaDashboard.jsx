// Desenho de enfeite do painel no fim do Hero (aria-hidden, não é clicável).
export default function PreviaDashboard() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-h-56 max-w-md select-none overflow-hidden rounded-t-[2rem] border border-b-0 border-white/70 bg-white/95 p-5 shadow-2xl shadow-ink/25 sm:max-h-64"
      draggable="false"
      onDragStart={(event) => event.preventDefault()}
    >
      <div className="flex gap-1 rounded-lg bg-slate-50 p-1 text-[11px] font-semibold">
        <span className="flex-1 rounded-md bg-white py-1.5 text-center text-ink shadow-sm">Foco</span>
        <span className="flex-1 py-1.5 text-center text-slate-400">Pausa curta</span>
        <span className="flex-1 py-1.5 text-center text-slate-400">Pausa longa</span>
      </div>
      <p className="my-5 text-center text-5xl font-medium tabular-nums text-ink sm:text-6xl">25:00</p>
      <div className="mb-4 rounded-lg bg-ink py-2 text-center text-xs font-semibold text-white">Iniciar</div>
      <div className="space-y-2 text-xs font-semibold">
        <div className="flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-white">
          <span className="grid h-4 w-4 place-items-center rounded border border-white/70 text-[10px]">✓</span>
          estudar química
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-slate-700">
          <span className="h-4 w-4 rounded border border-slate-300" />
          revisar biologia
        </div>
      </div>
    </div>
  );
}
