import { Link } from 'react-router-dom';

// Item do menu lateral das páginas com seções (Configurações e Perfil).
// Troca a seção pela âncora (#id), então o link direto continua valendo.
// No celular o menu vira uma fileira que rola na horizontal.
export default function AbaPagina({ id, Icone, ativa, children }) {
  return (
    <Link
      to={`#${id}`}
      replace
      aria-current={ativa ? 'page' : undefined}
      className={`flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 ${
        ativa ? 'bg-brand/10 text-brand ring-1 ring-brand/25' : 'text-slate-600 hover:bg-slate-100'
      }`}
    >
      <Icone className="h-5 w-5 shrink-0" aria-hidden="true" />
      {children}
    </Link>
  );
}
