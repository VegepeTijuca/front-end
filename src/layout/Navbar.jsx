import { useEffect, useState } from 'react';
import ConteudoNavbar from './ConteudoNavbar';
import useMediaQuery, { DESKTOP_QUERY } from '../hooks/useMediaQuery';
import useGavetaMobile from '../hooks/useGavetaMobile';

// Menu lateral: no desktop é uma barra fixa que abre com o mouse; no celular, uma gaveta.
// "aberto" vem do AppLayout (o mesmo estado nos dois casos).
// data-tema-fixo: o menu é azul-marinho nos dois temas (ver index.css).
export default function Navbar({ aberto, onFechar }) {
  const [expandida, setExpandida] = useState(false); // só vale no desktop: mouse em cima = barra larga
  const desktop = useMediaQuery(DESKTOP_QUERY);

  useGavetaMobile({ aberto, desktop, onFechar });

  // Se o menu fechar, a barra volta ao tamanho recolhido.
  useEffect(() => {
    if (!aberto) setExpandida(false);
  }, [aberto]);

  return (
    <>
      {/* Fundo escuro atrás da barra aberta (desktop) */}
      <div
        aria-hidden="true"
        onClick={() => setExpandida(false)}
        className={`fixed inset-0 z-20 hidden bg-black/50 transition-opacity duration-300 ease-out lg:block ${
          expandida ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Espaço reservado pra barra no desktop, senão o conteúdo ficaria por baixo dela */}
      <div className="hidden w-24 shrink-0 lg:block">
        <aside
          id="navegacao-lateral"
          data-tema-fixo
          onMouseEnter={() => setExpandida(true)}
          onMouseLeave={() => setExpandida(false)}
          onFocus={() => setExpandida(true)}
          // só recolhe quando o foco sai da barra de vez (não quando passa de um link pro outro)
          onBlur={(evento) => {
            if (!evento.currentTarget.contains(evento.relatedTarget)) setExpandida(false);
          }}
          className={`fixed inset-y-3 left-3 z-30 flex flex-col overflow-x-hidden overflow-y-auto rounded-3xl bg-navy p-3 text-white shadow-2xl shadow-slate-900/30 transition-[width] duration-300 ease-out ${
            expandida ? 'w-72' : 'w-18'
          }`}
        >
          <ConteudoNavbar compacto={!expandida} />
        </aside>
      </div>

      {/* Gaveta do celular */}
      <div
        className={`fixed inset-0 z-40 transition-[visibility] duration-300 lg:hidden ${
          aberto ? 'visible' : 'invisible pointer-events-none'
        }`}
      >
        <div
          aria-hidden="true"
          data-tema-fixo
          onClick={onFechar}
          className={`absolute inset-0 bg-slate-900/50 transition-opacity duration-300 ${
            aberto ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-tema-fixo
          aria-hidden={!aberto}
          // mesmo visual da barra do desktop: painel flutuante, cantos arredondados e padding igual
          className={`absolute inset-y-3 left-3 flex w-72 max-w-[calc(100vw-1.5rem)] flex-col overflow-x-hidden overflow-y-auto rounded-3xl bg-navy p-3 text-white shadow-2xl shadow-slate-900/30 transition-transform duration-300 ease-out ${
            aberto ? 'translate-x-0' : '-translate-x-[110%]'
          }`}
        >
          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar menu"
            className="-mb-1 self-end rounded-xl p-2 text-white hover:bg-white/10"
          >
            <span aria-hidden="true">✕</span>
          </button>

          <ConteudoNavbar onNavegar={onFechar} />
        </aside>
      </div>
    </>
  );
}
