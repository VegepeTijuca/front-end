// Classes do Tailwind repetidas no app (o cursor de botões e campos já vem do index.css).

// Campo de formulário padrão (cinza claro, fica branco ao focar)
export const campo =
  'block w-full rounded-xl border border-transparent bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/15';

// Campo mais baixo, pra formulários apertados (timers, evento)
export const campoCompacto =
  'w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10';

// Botão principal (azul cheio)
export const botaoPrimario =
  'rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark active:scale-[0.98] disabled:opacity-60';

// Botão só com borda, pra ações secundárias
export const botaoContorno =
  'rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-brand transition hover:bg-brand/5 active:scale-[0.98] disabled:opacity-60';

// Botão em pílula (Editar, Excluir, Salvar, Cancelar...)
export const botaoPilula = 'rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors disabled:opacity-60';
export const botaoPilulaPrimario = `${botaoPilula} bg-navy text-white hover:bg-brand-dark`;
export const botaoPilulaDiscreto = `${botaoPilula} text-slate-600 hover:bg-slate-100`;
export const botaoPilulaLink = `${botaoPilula} text-brand hover:bg-brand/5`;

// Botão pequeno, pra linhas de lista
export const botaoMini = 'rounded px-2 py-1 text-xs font-semibold transition-colors disabled:opacity-60';

// Botão de texto sem fundo, pra "Cancelar" e "Voltar" dentro de modais
export const botaoDiscreto =
  'rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-60';

// ---------- login e cadastro ----------

// Rótulo discreto e campo só com a linha embaixo
export const labelAuth = 'block text-sm font-medium text-slate-600';
export const campoAuth =
  'mt-1 block w-full rounded-t-lg border-0 border-b border-slate-300 bg-transparent px-3 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-navy focus:bg-slate-50';

// Botão principal largo do formulário
export const botaoAuth =
  'w-full rounded-xl bg-brand px-4 py-3.5 text-sm font-semibold text-white shadow-md shadow-navy/20 transition hover:bg-brand-dark focus:outline-none focus:ring-4 focus:ring-brand/30 active:scale-[0.99] disabled:opacity-60';

// Link em destaque dentro dos textos do formulário
export const linkAuth = 'font-semibold text-brand underline underline-offset-2';

// Fundo azul em degradê dos painéis de boas-vindas (login, cadastro e setup)
export const fundoPainelAzul = 'bg-[linear-gradient(165deg,#004A8F,#00356B_55%,#00264D)]';

// Campo com fundo branco e borda, pra formulários sobre fundo cinza (como o do timer)
export const campoContorno =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-brand/10';

// Rótulo de campo
export const rotulo = 'mb-2 block text-sm font-medium text-slate-700';

// Cartão branco com sombra suave que sobe no hover (landing: Recursos e Como funciona)
export const cartaoElevado =
  'rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_10px_40px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(51,73,214,0.15)]';
