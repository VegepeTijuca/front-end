import { NavLink } from 'react-router-dom';
import LogoNavbar from './LogoNavbar';
import NavItem from './NavItem';
import { ITENS_DO_SITE, ITENS_PRINCIPAIS } from '../data/navegacao';

// Logo e links do menu. É o mesmo na barra do desktop e na gaveta do celular.
// "compacto" = barra recolhida (só ícones). "onNavegar" roda ao clicar num link (a gaveta usa pra fechar).
export default function ConteudoNavbar({ onNavegar, compacto = false }) {
  return (
    <>
      <NavLink
        to="/dashboard"
        onClick={onNavegar}
        aria-label="CLɅSS.ME — ir para o painel"
        className="mb-6 block h-20 w-full shrink-0"
      >
        <LogoNavbar compacto={compacto} />
      </NavLink>

      <nav aria-label="Navegação principal" className="flex flex-1 flex-col">
        <div className="space-y-2">
          {ITENS_PRINCIPAIS.map((item) => (
            <NavItem key={item.to} {...item} onClick={onNavegar} compacto={compacto} />
          ))}
        </div>

        <div className="mt-6 space-y-2 border-t border-white/10 pt-6">
          {ITENS_DO_SITE.map((item) => (
            <NavItem key={item.to} {...item} onClick={onNavegar} compacto={compacto} />
          ))}
        </div>
      </nav>
    </>
  );
}
