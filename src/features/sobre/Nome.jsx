import SecaoPagina from '../../ui/SecaoPagina';
import { NOME } from '../../data/sobre';

// As letras C-L-A-S-S em blocos azuis (uma para cada pessoa do projeto); sobem quando o mouse passa.
export default function Nome() {
  return (
    <SecaoPagina id="nome" className="bg-page" largura="max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-accent">{NOME.eyebrow}</p>

      {/* items-end alinha por baixo (por causa do ".me") */}
      <div className="mt-10 flex flex-wrap items-end justify-center gap-2 sm:gap-3">
        {/* o índice diferencia letras repetidas */}
        {NOME.letras.map((letra, i) => (
          <span
            key={i}
            className="grid h-16 w-14 place-items-center rounded-2xl bg-linear-to-b from-accent-light to-accent text-4xl font-extrabold text-white shadow-lg shadow-accent/30 transition hover:-translate-y-2 sm:h-24 sm:w-20 sm:text-6xl"
          >
            <span className={letra === 'Ʌ' ? 'font-bold' : ''}>{letra}</span>
          </span>
        ))}
        <span className="text-4xl font-extrabold text-ink sm:text-6xl">.me</span>
      </div>

      <p className="mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-slate-600">{NOME.texto}</p>
    </SecaoPagina>
  );
}
