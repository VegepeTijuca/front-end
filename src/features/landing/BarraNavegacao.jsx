import { Link } from 'react-router-dom';
import Marca from '../../ui/Marca';
import { LINKS_LANDING } from '../../data/landing';

// Barra em pílula branca: logo, links que rolam até cada seção e botões de entrada.
// Logado, mostra só "Painel"; senão, "Entrar" e "Criar conta".
export default function BarraNavegacao({ autenticado }) {
  return (
    <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-full bg-white/90 gap-2 px-3 py-2.5 shadow-sm shadow-ink/5 backdrop-blur sm:px-6">
      <Link to="/" className="shrink-0">
        <Marca className="text-2xl font-extrabold tracking-tight text-accent" />
      </Link>

      {/* links só em telas médias pra cima (no celular não cabe) */}
      <ul className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
        {LINKS_LANDING.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="transition-colors hover:text-accent">
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-1 sm:gap-2">
        {autenticado ? (
          <Link
            to="/dashboard"
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            Painel
          </Link>
        ) : (
          <>
            <Link
              to="/login"
              className="rounded-full px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-accent sm:px-4"
            >
              Entrar
            </Link>
            <Link
              to="/cadastro"
              className="whitespace-nowrap rounded-full bg-accent px-4 py-2 sm:px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              Criar conta
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
