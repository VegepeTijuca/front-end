// Seção de uma página com menu lateral: só a que está ativa aparece. As outras ficam montadas e escondidas,
// pra não perder o que já foi feito nelas (por exemplo, "3 disciplinas adicionadas").
export default function PainelPagina({ id, ativa, titulo, texto, children }) {
  return (
    <section
      id={id}
      hidden={!ativa}
      aria-labelledby={`${id}-titulo`}
      className="animate-fade-in rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 id={`${id}-titulo`} className="text-2xl font-bold text-navy">
        {titulo}
      </h2>
      <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-500">{texto}</p>
      <div className="mt-6">{children}</div>
    </section>
  );
}
