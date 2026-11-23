import SecaoPagina from '../../ui/SecaoPagina';
import Destaque from '../../ui/Destaque';
import { cartaoElevado } from '../../ui/classes';
import { CARDS_RECURSOS } from '../../data/landing';

// Seção "Recursos": título e um cartão por recurso. Os textos vêm de data/landing.
export default function Recursos() {
  return (
    <SecaoPagina id="recursos">
      <h2 className="mx-auto max-w-3xl text-center text-3xl font-bold leading-[1.4] tracking-tight text-ink sm:text-5xl sm:leading-[1.35]">
        Tudo o que você precisa para <Destaque>dominar sua rotina de estudos</Destaque>
      </h2>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {CARDS_RECURSOS.map((card) => (
          <article key={card.titulo} className={cartaoElevado}>
            <h3 className="text-xl font-bold text-ink">{card.titulo}</h3>
            <p className="mt-3 leading-relaxed text-slate-600">{card.texto}</p>
          </article>
        ))}
      </div>
    </SecaoPagina>
  );
}
