import Alerta from '../../ui/Alerta';

// Barrinhas de progresso: as até a pergunta atual ficam azuis
function Progresso({ perguntas, atual }) {
  return (
    <div
      role="progressbar"
      aria-label="Progresso das perguntas"
      aria-valuemin={0}
      aria-valuemax={perguntas.length}
      aria-valuenow={atual + 1}
      className="mt-3 flex gap-1.5"
    >
      {perguntas.map((p, i) => (
        <div key={p.id} className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
          <div
            className={`h-full origin-left rounded-full bg-brand transition-transform duration-500 ease-out ${
              i <= atual ? 'scale-x-100' : 'scale-x-0'
            }`}
          />
        </div>
      ))}
    </div>
  );
}

// Uma opção de resposta (emoji, texto e descrição).
function Opcao({ opcao, selecionada, desabilitada, onEscolher }) {
  return (
    <button
      type="button"
      disabled={desabilitada}
      onClick={() => onEscolher(opcao.valor)}
      aria-pressed={selecionada}
      className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] hover:border-brand hover:bg-brand/5 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand/20 disabled:opacity-60 ${
        selecionada ? 'border-brand bg-brand/5' : 'border-slate-200 bg-white'
      }`}
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-xl">
        {opcao.emoji}
      </span>
      <span>
        <span className="block font-semibold text-slate-900">{opcao.valor}</span>
        <span className="block text-sm text-slate-500">{opcao.descricao}</span>
      </span>
    </button>
  );
}

// Campo que aparece quando a pessoa escolhe "Outro" pra escrever a resposta.
function CampoOutro({ valor, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="mt-4 flex gap-3">
      <input
        autoFocus
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        placeholder="O que você quer estudar?"
        aria-label="Outra área de estudo"
        className="h-12 flex-1 rounded-2xl border border-transparent bg-slate-50 px-5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/15"
      />
      <button
        type="submit"
        className="h-12 rounded-2xl bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-dark"
      >
        Continuar
      </button>
    </form>
  );
}

// Uma pergunta do setup, com as opções. Todo o estado vem do useSetupUsuario (prop "setup").
export default function PerguntaSetup({ setup }) {
  const { perguntas, pergunta, perguntaAtual, respostas, escolhendoOutro, enviando, erro, direcao, saindo } = setup;

  // entra do lado de onde a pessoa está indo; na saída, vai pro lado oposto
  const animacao = saindo
    ? direcao === 'avancar' ? 'animate-sai-esquerda' : 'animate-sai-direita'
    : direcao === 'avancar' ? 'animate-entra-direita' : 'animate-entra-esquerda';

  return (
    <>
      <div className="flex items-center justify-between text-sm">
        <p className="font-semibold text-brand">
          Pergunta {perguntaAtual + 1} de {perguntas.length}
        </p>
        <button
          type="button"
          onClick={setup.pular}
          disabled={enviando || saindo}
          className="text-slate-500 hover:text-navy disabled:opacity-60"
        >
          Pular por agora
        </button>
      </div>

      <Progresso perguntas={perguntas} atual={perguntaAtual} />

      {/* título, ajuda e opções formam um bloco só: sai e entra junto, deslizando */}
      <div key={pergunta.id} className={animacao}>
        <h1 className="mt-8 text-3xl font-semibold tracking-tight text-slate-900">{pergunta.titulo}</h1>
        <p className="mt-2 text-sm text-slate-500">{pergunta.ajuda}</p>

        <div className="mt-6 space-y-3">
          {pergunta.opcoes.map((opcao) => (
            <Opcao
              key={`${pergunta.id}-${opcao.valor}`}
              opcao={opcao}
              selecionada={respostas[pergunta.id] === opcao.valor || (opcao.valor === 'Outro' && escolhendoOutro)}
              desabilitada={enviando || saindo}
              onEscolher={setup.escolher}
            />
          ))}
        </div>

        {escolhendoOutro && (
          <CampoOutro valor={setup.outro} onChange={setup.setOutro} onSubmit={setup.confirmarOutro} />
        )}
      </div>

      {enviando && (
        <p role="status" className="mt-4 text-sm text-slate-500">
          Salvando...
        </p>
      )}

      {erro && (
        <Alerta className="mt-4">
          {erro}{' '}
          <button type="button" onClick={() => setup.enviar(respostas)} className="font-semibold underline">
            Tentar de novo
          </button>
        </Alerta>
      )}

      {perguntaAtual > 0 && (
        <button
          type="button"
          onClick={setup.voltar}
          disabled={enviando}
          className="mt-6 text-sm font-semibold text-slate-600 hover:text-navy disabled:opacity-60"
        >
          ← Voltar
        </button>
      )}
    </>
  );
}
