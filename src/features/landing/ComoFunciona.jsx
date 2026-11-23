import SecaoPagina from '../../ui/SecaoPagina';
import CabecalhoSecao from '../../ui/CabecalhoSecao';
import { cartaoElevado } from '../../ui/classes';
import { COMO_FUNCIONA } from '../../data/landing';

// Seção "Como funciona": passos numerados em cartões. Os textos vêm de data/landing.
export default function ComoFunciona() {
  return (
    <SecaoPagina id="como-funciona" className="bg-page">
      <CabecalhoSecao eyebrow={COMO_FUNCIONA.eyebrow} titulo={COMO_FUNCIONA.titulo} />

      <ol className="mt-14 grid gap-6 md:grid-cols-3">
        {COMO_FUNCIONA.passos.map((passo) => (
          <li key={passo.numero} className={cartaoElevado}>
            {/* accent/20 = azul com 20% de opacidade (número apagado) */}
            <span className="text-5xl font-extrabold text-accent/20">{passo.numero}</span>
            <h3 className="mt-4 text-xl font-bold text-ink">{passo.titulo}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{passo.texto}</p>
          </li>
        ))}
      </ol>
    </SecaoPagina>
  );
}
