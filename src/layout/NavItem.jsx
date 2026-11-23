import { NavLink } from 'react-router-dom';

// Link do menu lateral. Com a barra recolhida ("compacto") só o ícone fica e o texto encolhe até sumir.
export default function NavItem({ label, Icone, to, dica, end, onClick, compacto }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      title={dica ?? label}
      className={({ isActive }) =>
        `relative flex w-full items-center rounded-2xl px-3.5 py-2.5 text-sm font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white/60 ${
          isActive
            ? 'bg-white/10 text-white ring-1 ring-white/15'
            : 'text-slate-300 hover:bg-white/5 hover:text-white'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {/* tracinho azul na esquerda do item da página atual */}
          {isActive && (
            <span
              aria-hidden="true"
              className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-tj-blue"
            />
          )}

          {Icone && <Icone className="h-5 w-5 shrink-0" />}

          <span
            className={`overflow-hidden whitespace-nowrap transition-[max-width,margin,opacity] duration-300 ${
              compacto ? 'ml-0 max-w-0 opacity-0' : 'ml-3 max-w-48 opacity-100 delay-100'
            }`}
          >
            {label}
          </span>
        </>
      )}
    </NavLink>
  );
}
