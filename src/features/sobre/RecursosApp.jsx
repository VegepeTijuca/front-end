import SecaoPagina from '../../ui/SecaoPagina';
import CabecalhoSecao from '../../ui/CabecalhoSecao';
import { RECURSOS } from '../../data/sobre';

// Tudo o que o app oferece: 1 coluna no celular, 2 em telas médias e 4 no notebook.
export default function RecursosApp() {
  return (
    <SecaoPagina id="recursos" className="bg-page">
      <CabecalhoSecao
        eyebrow={RECURSOS.eyebrow}
        titulo={RECURSOS.titulo}
        texto={RECURSOS.texto}
        larguraTitulo="max-w-3xl"
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {RECURSOS.itens.map((recurso) => (
          <article
            key={recurso.titulo}
            className="rounded-3xl border-t-4 border-accent bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-lg"
          >
            <h3 className="text-xl font-bold text-ink">{recurso.titulo}</h3>
            <p className="mt-3 leading-relaxed text-slate-600">{recurso.texto}</p>
          </article>
        ))}
      </div>
    </SecaoPagina>
  );
}
