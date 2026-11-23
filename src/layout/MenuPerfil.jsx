import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Settings, User as UserIcon } from 'lucide-react';
import Avatar from '../ui/Avatar';
import { nomeDe } from '../utils/usuario';

// Visual das opções do menu (Perfil, Configurações, Sair)
const classeItem =
  'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100';

// Avatar no canto do cabeçalho. Ao clicar abre o menu da conta (perfil, configurações, sair).
// Visitante não tem perfil, então a opção "Perfil" some pra ele.
export default function MenuPerfil({ user, visitante, onSair }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);

  // Enquanto o menu está aberto, fecha ao clicar fora dele ou apertar Esc.
  useEffect(() => {
    if (!aberto) return;

    const aoClicarFora = (evento) => {
      if (!ref.current?.contains(evento.target)) setAberto(false);
    };
    const aoApertarTecla = (evento) => {
      if (evento.key === 'Escape') setAberto(false);
    };

    document.addEventListener('mousedown', aoClicarFora);
    document.addEventListener('keydown', aoApertarTecla);
    // tira os ouvintes quando o menu fecha
    return () => {
      document.removeEventListener('mousedown', aoClicarFora);
      document.removeEventListener('keydown', aoApertarTecla);
    };
  }, [aberto]);

  return (
    <div ref={ref} className="relative ml-auto">
      <button
        type="button"
        onClick={() => setAberto((atual) => !atual)}
        aria-label="Abrir menu da conta"
        aria-haspopup="menu"
        aria-expanded={aberto}
        title={visitante ? 'Menu do visitante' : 'Perfil e configurações'}
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition hover:bg-slate-100"
      >
        <Avatar user={user} />
        <div className="hidden text-left leading-tight sm:block">
          <p className="text-xs font-semibold text-slate-800">{nomeDe(user)}</p>
          {user?.role && <p className="text-[11px] text-slate-500">{user.role}</p>}
        </div>
        <svg
          viewBox="0 0 20 20"
          className={`h-3.5 w-3.5 text-slate-500 transition-transform ${aberto ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {aberto && (
        <div
          role="menu"
          className="absolute right-0 top-full z-30 mt-2 w-60 origin-top-right animate-pop rounded-xl bg-white p-1 shadow-lg ring-1 ring-slate-200"
        >
          <div className="border-b border-slate-100 px-3 py-2">
            <p className="truncate text-xs font-semibold text-slate-800">{nomeDe(user)}</p>
            <p className="truncate text-[11px] text-slate-500">
              {visitante ? 'Modo visitante' : (user?.email ?? '')}
            </p>
          </div>
          {!visitante && (
            <Link to="/perfil" role="menuitem" onClick={() => setAberto(false)} className={`mt-1 ${classeItem}`}>
              <UserIcon className="h-4 w-4 shrink-0" />
              Perfil
            </Link>
          )}
          <Link to="/configuracoes" role="menuitem" onClick={() => setAberto(false)} className={`mt-1 ${classeItem}`}>
            <Settings className="h-4 w-4 shrink-0" />
            Configurações
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setAberto(false);
              onSair();
            }}
            className={classeItem}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {visitante ? 'Sair do modo visitante' : 'Sair'}
          </button>
        </div>
      )}
    </div>
  );
}
