import { apagarDadosLocais } from '../../services/visitante';

// Só no modo visitante: apaga tudo o que ficou salvo neste navegador.
export default function DadosVisitante() {
  // confirma, apaga tudo e recarrega no painel
  function apagar() {
    if (window.confirm('Apagar todos os dados do modo visitante?')) {
      apagarDadosLocais();
      window.location.assign('/dashboard');
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="min-w-0 max-w-md">
        <h3 className="font-semibold text-slate-800">Dados do modo visitante</h3>
        <p className="mt-0.5 text-sm text-slate-500">
          Apaga disciplinas, conteúdos, tarefas, eventos e timers criados neste navegador.
        </p>
      </div>
      <button
        type="button"
        onClick={apagar}
        className="rounded-xl border border-aviso-borda px-4 py-2 text-sm font-semibold text-aviso transition hover:bg-aviso-bg active:scale-[0.98]"
      >
        Apagar dados
      </button>
    </div>
  );
}
