import { Link } from 'react-router-dom';
import { VIEWS } from './config';

// Botão quadrado com um símbolo (setas). Com "className" dá pra esconder no celular.
function BotaoIcone({ label, onClick, className = '', children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`h-9 w-9 place-items-center rounded-lg bg-slate-100 text-lg font-bold leading-none text-navy transition hover:bg-slate-200 active:scale-90 ${
        className || 'grid'
      }`}
    >
      {children}
    </button>
  );
}

// Botão cinza claro de texto (Hoje, Expandir)
const botaoClaro =
  'h-9 rounded-lg bg-slate-100 px-3 text-sm font-semibold text-navy transition hover:bg-slate-200 active:scale-95';

// Linha 1: título do período (ex.: "novembro de 2026") e setas de navegação
function LinhaNavegacao({ controller, onHoje }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h2 className="min-w-0 truncate text-lg font-bold capitalize text-navy">{controller.view?.title}</h2>

      <div className="flex shrink-0 items-center gap-1.5">
        <BotaoIcone label="Ano anterior" onClick={() => controller.prevYear()} className="hidden sm:grid">
          «
        </BotaoIcone>
        <BotaoIcone label="Anterior" onClick={() => controller.prev()}>
          ‹
        </BotaoIcone>
        <button type="button" onClick={onHoje} className={botaoClaro}>
          Hoje
        </button>
        <BotaoIcone label="Próximo" onClick={() => controller.next()}>
          ›
        </BotaoIcone>
        <BotaoIcone label="Próximo ano" onClick={() => controller.nextYear()} className="hidden sm:grid">
          »
        </BotaoIcone>
      </div>
    </div>
  );
}

// Botões Mês / Semana / Dia / Lista. O marcado vem do calendário (controller.view.type).
function SeletorVisao({ controller }) {
  const activeView = controller.view?.type;

  return (
    <div className="flex rounded-lg bg-slate-100 p-0.5">
      {VIEWS.map((v) => (
        <button
          key={v.type}
          type="button"
          onClick={() => controller.changeView(v.type)}
          aria-pressed={activeView === v.type}
          className={`h-8 rounded-md px-3 text-sm font-semibold transition-all duration-200 ${
            v.desktopOnly ? 'hidden sm:block' : ''
          } ${activeView === v.type ? 'bg-navy text-white shadow-sm' : 'text-slate-600 hover:text-navy'}`}
        >
          {v.label}
        </button>
      ))}
    </div>
  );
}

// Barra de cima do calendário: navegação, "ir para a data", visão e novo evento. Sem estado próprio.
export default function BarraControles({ controller, dataIr, onIrParaData, onHoje, expandido, onNovo }) {
  return (
    <>
      <LinhaNavegacao controller={controller} onHoje={onHoje} />

      {/* linha 2: ir pra data, trocar visão, expandir e novo evento */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <input
          type="date"
          aria-label="Ir para a data"
          value={dataIr}
          onChange={(e) => onIrParaData(e.target.value)}
          className="h-9 rounded-lg border border-slate-200 px-2 text-sm text-slate-700 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
        />

        <SeletorVisao controller={controller} />

        <div className="ml-auto flex items-center gap-2">
          {!expandido && (
            <Link to="/calendario" className={`inline-flex items-center gap-1.5 ${botaoClaro}`}>
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M12 3h5v5M8 17H3v-5M17 3l-6 6M3 17l6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Expandir
            </Link>
          )}
          <button
            type="button"
            onClick={onNovo}
            className="h-9 rounded-lg bg-brand px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark active:scale-95"
          >
            + Novo evento
          </button>
        </div>
      </div>
    </>
  );
}
