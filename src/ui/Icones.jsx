// Ícones de ação (lápis e lixeira) e o botão quadrado que os usa.
// O texto fica em aria-label e title: leitor de tela lê, o mouse mostra a dica.

export function IconeEditar({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M13.5 3.5l3 3L7 16H4v-3l9.5-9.5z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 5l3 3" strokeLinecap="round" />
    </svg>
  );
}

export function IconeExcluir({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 6h12M8 6V4h4v2M6 6l1 10h6l1-10M9 9v4M11 9v4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const base =
  'grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60';

const variantes = {
  editar: 'text-slate-500 hover:bg-brand/10 hover:text-brand focus-visible:outline-brand',
  excluir: 'text-slate-500 hover:bg-red-50 hover:text-red-600 focus-visible:outline-red-500',
};

// tipo: 'editar' | 'excluir'. "rotulo" é o texto acessível (ex.: 'Editar "Cálculo"').
export function BotaoIcone({ tipo, rotulo, dica, className = '', ...resto }) {
  const Icone = tipo === 'editar' ? IconeEditar : IconeExcluir;
  return (
    <button
      type="button"
      aria-label={rotulo}
      title={dica || rotulo}
      className={`${base} ${variantes[tipo]} ${className}`}
      {...resto}
    >
      <Icone />
    </button>
  );
}
