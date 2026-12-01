import { Link } from 'react-router-dom';
import BarraNavegacao from './BarraNavegacao';
import PreviaDashboard from './PreviaDashboard';
import Destaque from '../../ui/Destaque';
import { HERO } from '../../data/landing';

// Etiqueta flutuante ao lado do título (só em telas grandes).
function Etiqueta({ children, className = '' }) {
  return (
    <span
      className={`absolute hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white shadow-xl shadow-ink/25 xl:inline-flex ${className}`}
    >
      <span className="h-2 w-2 rounded-full bg-sky-400" aria-hidden="true" />
      {children}
    </span>
  );
}

// Topo da página inicial: navegação, título, chamada pra ação e a prévia do painel.
export default function Hero({ autenticado }) {
  return (
    <section id="inicio" className="w-full">
      {/* fundo em 5 camadas (esmaece no fim, brilhos e base clara) */}
      <div className="relative overflow-hidden bg-[linear-gradient(to_bottom,transparent_72%,#fff_100%),radial-gradient(ellipse_at_50%_115%,#3349D6_0%,rgba(51,73,214,0.4)_24%,transparent_54%),radial-gradient(circle_at_90%_70%,rgba(56,189,248,0.32),transparent_34%),radial-gradient(circle_at_8%_72%,rgba(51,73,214,0.22),transparent_36%),linear-gradient(#EEF1FF,#FFFFFF_55%)] px-4 pt-5 sm:px-8">
        <BarraNavegacao autenticado={autenticado} />

        <div className="relative mx-auto mt-14 max-w-4xl text-center sm:mt-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-accent shadow-sm">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {HERO.selo}
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.4] tracking-tight text-ink min-[400px]:text-5xl sm:text-6xl sm:leading-[1.25] lg:text-7xl">
            Estude com clareza. Alcance seus objetivos <Destaque>sem sobrecarga</Destaque>
          </h1>

          <Etiqueta className="-left-24 top-44">{HERO.badges[0]}</Etiqueta>
          <Etiqueta className="-right-24 top-72">{HERO.badges[1]}</Etiqueta>

          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            O Cl<span className="font-bold">ʌ</span>ss.me é o planejador de estudos inteligente que organiza sua
            rotina, acompanha seu progresso e transforma o seu tempo em aprovação.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to={autenticado ? '/dashboard' : '/cadastro'}
              className="w-full rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition hover:bg-accent-dark hover:shadow-xl sm:w-auto"
            >
              {autenticado ? HERO.botaoLogado : HERO.botaoVisitante}
            </Link>
          </div>
        </div>

        <div className="relative mx-auto mt-14 max-w-4xl">
          <PreviaDashboard />
        </div>
      </div>
    </section>
  );
}
