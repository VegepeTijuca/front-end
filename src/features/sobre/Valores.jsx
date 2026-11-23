import SecaoPagina from '../../ui/SecaoPagina';
import CabecalhoSecao from '../../ui/CabecalhoSecao';
import { VALORES } from '../../data/sobre';

// Os valores da marca em cartões numerados.
export default function Valores() {
  return (
    <SecaoPagina id="valores">
      <CabecalhoSecao eyebrow={VALORES.eyebrow} titulo={VALORES.titulo} />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {VALORES.itens.map((valor) => (
          <article
            key={valor.numero}
            className="rounded-3xl border border-slate-100 bg-page p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-lg"
          >
            {/* text-accent/20 = azul com 20% de opacidade (número "apagado") */}
            <span className="text-5xl font-extrabold text-accent/20">{valor.numero}</span>
            <h3 className="mt-4 text-xl font-bold text-ink">{valor.titulo}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{valor.texto}</p>
          </article>
        ))}
      </div>
    </SecaoPagina>
  );
}
