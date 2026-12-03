import { Pencil, Trash2 } from 'lucide-react';

// Botão quadrado de ação (editar e excluir).
// O texto fica em aria-label e title: leitor de tela lê, o mouse mostra a dica.

const base =
  'grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60';

const variantes = {
  editar: 'text-slate-500 hover:bg-brand/10 hover:text-brand focus-visible:outline-brand',
  excluir: 'text-slate-500 hover:bg-red-50 hover:text-red-600 focus-visible:outline-red-500',
};

// tipo: 'editar' | 'excluir'. "rotulo" é o texto acessível (ex.: 'Editar "Cálculo"').
export function BotaoIcone({ tipo, rotulo, dica, className = '', ...resto }) {
  const Icone = tipo === 'editar' ? Pencil : Trash2;
  return (
    <button
      type="button"
      aria-label={rotulo}
      title={dica || rotulo}
      className={`${base} ${variantes[tipo]} ${className}`}
      {...resto}
    >
      <Icone className="h-4.5 w-4.5" strokeWidth={1.8} />
    </button>
  );
}
