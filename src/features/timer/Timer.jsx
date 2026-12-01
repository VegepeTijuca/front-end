import Colapsavel from '../../ui/Colapsavel';
import FormIniciarTimer from './FormIniciarTimer';
import GerenciarTimers from './GerenciarTimers';
import SessaoAtiva from './SessaoAtiva';
import useFormTimer from './useFormTimer';
import useSessaoTimer from './useSessaoTimer';

// Título e frase de apoio do cartão, que mudam conforme o estado do timer.
function Cabecalho({ sessao }) {
  const { iniciado, emPausa, objetivo, pausado, fim } = sessao;

  // título: o objetivo (ou "Descanso") enquanto roda; antes de começar, o nome do cartão
  let titulo = 'Timer de estudo';
  if (iniciado) titulo = emPausa ? 'Descanso' : objetivo;

  // frase embaixo do título
  let apoio = 'Informe as durações de foco e descanso. O timer alterna entre elas até você encerrar.';
  if (iniciado) {
    const horaFinal = new Date(fim).toLocaleTimeString('pt-BR', { timeStyle: 'short' });
    apoio = pausado ? 'Em pausa' : `Termina às ${horaFinal}`;
  }

  return (
    <header className="mb-6 text-center">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand">
        {emPausa ? 'Hora do descanso' : 'Sessão de estudo'}
      </p>
      <h2 className="break-words text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{titulo}</h2>
      <p className="mt-2 text-sm text-slate-500">{apoio}</p>
    </header>
  );
}

// Cartão do timer de estudo: o formulário antes de começar e a contagem depois.
// A lógica da contagem fica no useSessaoTimer e a do formulário no useFormTimer.
export default function Timer() {
  const sessao = useSessaoTimer();
  const form = useFormTimer({ bloqueado: sessao.carregando || sessao.iniciado });

  // Só começa se o formulário estiver válido
  function iniciar(e) {
    e.preventDefault();
    const dados = form.validar();
    if (dados) sessao.iniciar(dados);
  }

  // Encerra a sessão e limpa o formulário pra próxima
  function encerrar() {
    sessao.encerrar();
    form.limpar();
  }

  return (
    <section
      // o fundo fica verdinho durante o descanso
      className={`mx-auto w-full max-w-2xl rounded-3xl border border-slate-200 p-6 shadow-sm transition-colors duration-700 ease-in-out sm:p-8 ${
        sessao.emPausa ? 'bg-emerald-50' : 'bg-slate-50'
      }`}
    >
      <Cabecalho sessao={sessao} />

      <Colapsavel aberto={!!sessao.aviso}>
        <p role="status" className="mb-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {sessao.aviso}
        </p>
      </Colapsavel>

      {sessao.carregando ? (
        <p className="text-center text-sm text-slate-500">Carregando...</p>
      ) : sessao.iniciado ? (
        <SessaoAtiva sessao={sessao} onEncerrar={encerrar} />
      ) : (
        <FormIniciarTimer form={form} onSubmit={iniciar} />
      )}

      {form.modalAberto && <GerenciarTimers onFechar={form.fecharModal} />}
    </section>
  );
}
