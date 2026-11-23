import { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import MenuPerfil from './MenuPerfil';
import TourInicial from './TourInicial';
import useTourInicial from './useTourInicial';
import useAuth from '../hooks/useAuth';
import useTema from '../hooks/useTema';
import useMediaQuery, { DESKTOP_QUERY } from '../hooks/useMediaQuery';

// Moldura das telas de dentro do app: menu lateral, cabeçalho com o menu da conta e a página (<Outlet />).
export default function AppLayout() {
  const { user, token, visitante, sair } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const tour = useTourInicial({ user, token });
  const { escuro } = useTema();

  // Um estado só pro menu: no desktop é a barra lateral, no celular é a gaveta.
  const desktop = useMediaQuery(DESKTOP_QUERY);
  const [navAberto, setNavAberto] = useState(desktop);

  const fecharNav = useCallback(() => setNavAberto(false), []);
  const alternarNav = useCallback(() => setNavAberto((aberto) => !aberto), []);

  // Ao mudar o tamanho da tela: abre no desktop, fecha no celular.
  useEffect(() => {
    setNavAberto(desktop);
  }, [desktop]);

  function sairDaConta() {
    sair();
    navigate('/login', { replace: true });
  }

  return (
    // data-tema liga as cores escuras (index.css); data-color-scheme faz o calendário acompanhar
    <div
      data-tema={escuro ? 'escuro' : 'claro'}
      data-color-scheme={escuro ? 'dark' : 'light'}
      className="flex min-h-screen bg-page font-['Nunito',sans-serif]"
    >
      <Navbar aberto={navAberto} onFechar={fecharNav} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center px-4 md:px-8">
          <button
            type="button"
            onClick={alternarNav}
            aria-label={navAberto ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={navAberto}
            aria-controls="navegacao-lateral"
            className="grid h-9 w-9 place-items-center rounded-lg text-navy hover:bg-slate-200/60 lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
          </button>

          <MenuPerfil user={user} visitante={visitante} onSair={sairDaConta} />
        </header>
        <div className="flex-1">
          {/* O key troca a cada página, então o conteúdo entra de novo com a animação.
              Tem que ser fade-in (só opacidade): animações com transform deixam o botão "+" e os
              modais (position: fixed) presos dentro desta caixa em vez de fixos na tela. */}
          <div key={location.pathname} className="animate-fade-in">
            <Outlet />
          </div>
        </div>
      </div>
      {tour.aberto && <TourInicial onFechar={tour.fechar} />}
    </div>
  );
}
