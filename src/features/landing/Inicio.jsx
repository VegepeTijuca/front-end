import useAuth from '../../hooks/useAuth';
import Hero from './Hero';
import Recursos from './Recursos';
import ComoFunciona from './ComoFunciona';
import FeitoPorEstudantes from './FeitoPorEstudantes';
import Rodape from './Rodape';

// Página inicial (landing): só empilha as seções na ordem em que aparecem.
export default function Inicio() {
  const { autenticado } = useAuth();

  return (
    <div className="min-h-screen scroll-smooth bg-white font-['Nunito',sans-serif] text-slate-900">
      <Hero autenticado={autenticado} />
      <Recursos />
      <ComoFunciona />
      <FeitoPorEstudantes />
      <Rodape autenticado={autenticado} />
    </div>
  );
}
