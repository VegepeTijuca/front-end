// Topo das seções das páginas públicas: chamada pequena em azul, título grande e texto de apoio (opcional).
export default function CabecalhoSecao({ eyebrow, titulo, texto, larguraTitulo = 'max-w-2xl' }) {
  return (
    <>
      <p className="text-center text-sm font-bold uppercase tracking-widest text-accent">{eyebrow}</p>
      <h2
        className={`mx-auto mt-3 ${larguraTitulo} text-center text-3xl font-bold tracking-tight text-ink sm:text-5xl`}
      >
        {titulo}
      </h2>
      {texto && (
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-slate-600">{texto}</p>
      )}
    </>
  );
}
