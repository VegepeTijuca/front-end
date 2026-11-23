import { CircleCheck, Pause, Play } from 'lucide-react';
import Contador from './Contador';

// Texto do selo (o estado sempre aparece escrito, não só por cor)
function textoDoEstado({ finalizado, pausado, emPausa }) {
  if (finalizado) return 'Concluído';
  if (pausado) return 'Pausado';
  return emPausa ? 'Descansando' : 'Em andamento';
}

// Ícone do selo: ✓ concluído, ❚❚ pausado, ▶ rodando
function IconeDoEstado({ finalizado, pausado }) {
  const Icone = finalizado ? CircleCheck : pausado ? Pause : Play;
  return <Icone className="h-4 w-4" />;
}

// O que o timer mostra com a sessão rodando: selo de estado, relógio e botões.
// "onEncerrar" vem de fora porque, além de parar a sessão, também limpa o formulário.
export default function SessaoAtiva({ sessao, onEncerrar }) {
  const { finalizado, pausado, emPausa, restante, pausar, retomar } = sessao;

  return (
    <div className="animate-fade-in space-y-6">
      {/* a cor do selo é sempre a mesma: quem diz o estado é o texto */}
      <div className="flex justify-center">
        <span
          role="status"
          className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-1.5 text-sm font-semibold text-white"
        >
          <IconeDoEstado finalizado={finalizado} pausado={pausado} />
          {textoDoEstado({ finalizado, pausado, emPausa })}
        </span>
      </div>

      <Contador ms={restante} />

      {/* só aparece quando acaba e não tem descanso pra começar */}
      {finalizado && (
        <p role="status" className="animate-pop text-center font-semibold text-slate-800">
          Sessão concluída! Bom trabalho.
        </p>
      )}

      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        {!finalizado && (
          <button
            type="button"
            onClick={pausado ? retomar : pausar}
            className={`rounded-xl px-5 py-3 font-semibold transition active:scale-[0.98] focus:outline-none focus:ring-4 ${
              pausado
                ? 'bg-brand text-white hover:bg-brand-dark focus:ring-brand/20'
                : 'border border-brand bg-white text-brand hover:bg-brand/5 focus:ring-brand/20'
            }`}
          >
            {pausado ? 'Retomar' : 'Pausar'}
          </button>
        )}
        <button
          type="button"
          onClick={onEncerrar}
          className="rounded-xl bg-navy px-5 py-3 font-semibold text-white transition hover:bg-brand-dark active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-navy/25"
        >
          Encerrar sessão
        </button>
      </div>
    </div>
  );
}
