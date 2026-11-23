import { PASSOS_CADASTRO } from '../../data/passosCadastro';

// Passos do painel azul: os anteriores a "atual" ganham ✓ e os próximos ficam apagados.
export default function PassosCadastro({ atual }) {
  return (
    <ol className="mt-10 grid max-w-xl grid-cols-3 gap-4">
      {PASSOS_CADASTRO.map((passo) => {
        const ativo = passo.numero === atual;
        const feito = passo.numero < atual;

        return (
          <li
            key={passo.numero}
            className={`flex min-h-40 flex-col justify-between rounded-3xl p-4 text-sm font-medium ${
              ativo ? 'bg-white text-slate-900' : 'bg-white/15 text-white/70'
            }`}
          >
            <span
              className={`grid h-8 w-8 place-items-center rounded-full text-sm ${
                ativo
                  ? 'bg-brand text-white'
                  : feito
                    ? 'bg-white/90 text-brand'
                    : 'border border-white/50 text-white/80'
              }`}
            >
              {feito ? '✓' : passo.numero}
            </span>
            {passo.titulo}
          </li>
        );
      })}
    </ol>
  );
}
