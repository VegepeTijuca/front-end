import useAuth from '../../hooks/useAuth';
import { botaoContorno } from '../../ui/classes';
import { idDoToken } from '../../services/token';
import { reiniciarTour } from '../../layout/useTourInicial';
import DadosVisitante from './DadosVisitante';

// Dados do app. Conta: rever o tour. Visitante: apagar o que ficou neste navegador
// (visitante não tem tour, porque o tour é guardado por id de usuário).
export default function DadosApp() {
  const { token, visitante } = useAuth();

  // o tour abre sozinho quando o painel carrega
  function reverTour() {
    reiniciarTour(idDoToken(token));
    window.location.assign('/dashboard');
  }

  if (visitante) return <DadosVisitante />;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="min-w-0 max-w-md">
        <h3 className="font-semibold text-slate-800">Tour de boas-vindas</h3>
        <p className="mt-0.5 text-sm text-slate-500">Veja de novo a apresentação que aparece no primeiro acesso.</p>
      </div>
      <button type="button" onClick={reverTour} className={botaoContorno}>
        Rever o tour
      </button>
    </div>
  );
}
