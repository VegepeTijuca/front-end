import SecaoPagina from '../../ui/SecaoPagina';
import Destaque from '../../ui/Destaque';
import { HISTORIA } from '../../data/sobre';

// De onde veio o class.me: a rotina, o que não funcionava (riscado) e a decisão de criar a ferramenta.
export default function Historia() {
  return (
    <SecaoPagina id="historia" largura="max-w-3xl">
      <h2 className="text-3xl font-bold leading-[1.4] tracking-tight text-ink sm:text-5xl sm:leading-[1.35]">
        Uma rotina exaustiva que decidimos <Destaque>mudar.</Destaque>
      </h2>

      <p className="mt-8 text-lg leading-relaxed text-slate-600">{HISTORIA.intro}</p>

      <ul className="mt-4 space-y-3">
        {HISTORIA.tentativas.map((tentativa) => (
          <li key={tentativa} className="rounded-xl bg-slate-50 px-5 py-3 text-slate-500 line-through">
            {tentativa}
          </li>
        ))}
      </ul>

      {/* card de destaque com a "virada" da história */}
      <div className="mt-8 rounded-3xl bg-linear-to-br from-accent to-ink p-7 text-xl font-bold leading-snug text-white shadow-lg shadow-accent/25 sm:p-9 sm:text-2xl">
        {HISTORIA.virada}
      </div>
    </SecaoPagina>
  );
}
