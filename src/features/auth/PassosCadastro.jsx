import { useEffect, useState } from 'react';
import { PASSOS_CADASTRO } from '../../data/passosCadastro';

// Lembra o último passo mostrado. Cadastro e setup são páginas diferentes (o componente é montado de novo),
// então é isso que deixa a troca 1 → 2 animada em vez de aparecer já pronta.
let ultimoPasso = null;

// Passos do painel azul. O passo atual fica branco, maior e com "Você está aqui";
// os anteriores ganham ✓ e os próximos ficam apagados. "detalhe" (opcional) mostra o andamento
// dentro do passo atual: { atual, total, texto }.
export default function PassosCadastro({ atual, detalhe }) {
  // começa no passo anterior e, no frame seguinte, vai pro atual: o CSS anima a diferença
  const [exibido, setExibido] = useState(ultimoPasso ?? atual);

  useEffect(() => {
    const id = requestAnimationFrame(() => setExibido(atual));
    ultimoPasso = atual;
    return () => {
      cancelAnimationFrame(id);
      if (atual === 3) ultimoPasso = null; // fluxo terminou: um novo setup (Perfil → Refazer) começa do zero
    };
  }, [atual]);

  return (
    <ol aria-label="Etapas da criação da conta" className="mt-10 grid max-w-xl grid-cols-3 items-stretch gap-4">
      {PASSOS_CADASTRO.map((passo) => {
        const ativo = passo.numero === exibido;
        const feito = passo.numero < exibido;

        return (
          <li
            key={passo.numero}
            aria-current={ativo ? 'step' : undefined}
            className={`relative flex min-h-40 flex-col justify-between rounded-3xl p-4 text-sm font-medium transition-all duration-500 ease-out ${
              ativo
                ? '-translate-y-1.5 bg-white text-slate-900 shadow-xl shadow-black/20 ring-4 ring-white/30'
                : feito
                  ? 'bg-white/25 text-white'
                  : 'bg-white/10 text-white/60'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span
                className={`relative grid h-8 w-8 place-items-center rounded-full text-sm font-bold transition-all duration-500 ${
                  ativo
                    ? 'bg-brand text-white'
                    : feito
                      ? 'bg-white text-brand'
                      : 'border border-white/50 text-white/80'
                }`}
              >
                {ativo && (
                  <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-brand/40" />
                )}
                {feito ? (
                  <span key="feito" className="relative animate-check">
                    ✓
                  </span>
                ) : (
                  <span className="relative">{passo.numero}</span>
                )}
              </span>

              {(ativo || feito) && (
                <span
                  className={`animate-fade-in rounded-full px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide ${
                    ativo ? 'bg-brand/10 text-brand' : 'bg-white/20 text-white'
                  }`}
                >
                  {ativo ? 'Você está aqui' : 'Feito'}
                </span>
              )}
            </div>

            <div>
              <p className="leading-snug">{passo.titulo}</p>

              {ativo && detalhe && (
                <div className="mt-3 animate-fade-in">
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-brand transition-[width] duration-500 ease-out"
                      style={{ width: `${(detalhe.atual / detalhe.total) * 100}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-slate-500">{detalhe.texto}</p>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
