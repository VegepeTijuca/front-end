// Seção das configurações em duas colunas: título à esquerda, conteúdo à direita. "atraso" (ms) escalona a entrada.
export default function SecaoConfig({ id, numero, titulo, texto, children, atraso = 0 }) {
  return (
    <section
      id={id}
      style={{ animationDelay: `${atraso}ms` }}
      className="grid scroll-mt-6 animate-fade-up gap-6 border-t border-slate-200 py-10 md:grid-cols-[230px_1fr] md:gap-10"
    >
      <header>
        <p className="text-sm font-bold tabular-nums text-tj-orange">{numero}</p>
        <h2 className="mt-1 text-2xl font-bold text-navy">{titulo}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">{texto}</p>
      </header>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
