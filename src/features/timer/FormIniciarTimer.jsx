import Colapsavel from '../../ui/Colapsavel';
import { campoContorno, rotulo } from '../../ui/classes';
import { TIMERS_SUGERIDOS } from '../../data/presets';

// Campo de horário (HH:mm) com rótulo e uma dica opcional embaixo.
function CampoHora({ id, titulo, valor, onChange, dica }) {
  return (
    <div>
      <label htmlFor={id} className={rotulo}>
        {titulo}
      </label>
      <input
        id={id}
        type="time"
        step="60"
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        required
        className={campoContorno}
      />
      {dica && <p className="mt-1.5 text-xs text-slate-500">{dica}</p>}
    </div>
  );
}

// Atalhos de duração: os timers salvos da pessoa ou, se não tiver nenhum, os sugeridos.
function Atalhos({ form }) {
  const { timers, escolhido, usarTimer, abrirModal } = form;
  const atalhos = timers.length > 0 ? timers : TIMERS_SUGERIDOS;

  return (
    <div>
      <p className="mb-2 flex items-baseline justify-between gap-2 text-sm font-medium text-slate-700">
        {timers.length > 0 ? 'Seus timers' : 'Duração rápida'}
        <button type="button" onClick={abrirModal} className="text-xs font-semibold text-brand hover:underline">
          Gerenciar timers
        </button>
      </p>

      <div className="flex flex-wrap gap-2">
        {atalhos.map((timer) => {
          // timers salvos têm "id" e os sugeridos têm "chave"
          const ativo = escolhido === (timer.id ?? timer.chave);
          return (
            <button
              key={timer.id ?? timer.chave}
              type="button"
              onClick={() => usarTimer(timer)}
              aria-pressed={ativo}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition active:scale-95 ${
                ativo
                  ? 'border-brand bg-brand text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-brand/50'
              }`}
            >
              {timer.nome} <span className={ativo ? 'text-white/70' : 'text-slate-400'}>{timer.foco} min</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Formulário que aparece antes de começar a estudar. Todo o estado vem do useFormTimer (prop "form").
export default function FormIniciarTimer({ form, onSubmit }) {
  return (
    <form className="animate-fade-in space-y-5" onSubmit={onSubmit}>
      <Atalhos form={form} />

      <div>
        <label htmlFor="timer-objetivo" className={rotulo}>
          Objetivo de estudo
        </label>
        <input
          id="timer-objetivo"
          type="text"
          placeholder="ex.: Revisar notas de biologia"
          value={form.objetivo}
          onChange={(e) => form.setObjetivo(e.target.value)}
          required
          className={campoContorno}
        />
      </div>

      <CampoHora id="timer-foco" titulo="Foco (horas:minutos)" valor={form.foco} onChange={form.mudarFoco} />
      <CampoHora
        id="timer-pausa"
        titulo="Descanso (horas:minutos)"
        valor={form.pausa}
        onChange={form.mudarPausa}
        dica="Use 00:00 para estudar sem descanso."
      />

      <Colapsavel aberto={!!form.erro}>
        <p role="alert" className="text-sm text-aviso">
          {form.erro}
        </p>
      </Colapsavel>

      <button
        type="submit"
        className="w-full rounded-xl bg-brand px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-dark focus:outline-none focus:ring-4 focus:ring-brand/20 active:scale-[0.98]"
      >
        Iniciar estudos
      </button>
    </form>
  );
}
