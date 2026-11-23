import HeroSobre from './HeroSobre';
import Historia from './Historia';
import Nome from './Nome';
import Valores from './Valores';
import RecursosApp from './RecursosApp';

// Página "Sobre nós": empilha as seções na ordem em que aparecem ao visitante.
export default function Sobre() {
  return (
    <div className="min-h-screen scroll-smooth bg-white font-['Nunito',sans-serif] text-slate-900">
      <HeroSobre />
      <Historia />
      <Nome />
      <Valores />
      <RecursosApp />
    </div>
  );
}
