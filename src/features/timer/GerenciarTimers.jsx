import { useEffect, useState } from 'react';
import Alerta from '../../ui/Alerta';
import Modal from '../../ui/Modal';
import { botaoPrimario, campoCompacto } from '../../ui/classes';
import { criarTimer, definirTimerPadrao, listarTimers, removerTimer } from '../../services/timerService';

// Janela pra ver, criar e apagar os timers salvos e escolher qual é o padrão.
// Quem usa mostra só quando precisa: {aberto && <GerenciarTimers onFechar={...} />}
export default function GerenciarTimers({ onFechar }) {
  const [timers, setTimers] = useState([]);
  const [erro, setErro] = useState('');

  // campos do formulário de criar (ficam como texto, que é o que o <input> devolve)
  const [nome, setNome] = useState('');
  const [foco, setFoco] = useState('25');
  const [pausa, setPausa] = useState('5');

  // carrega ao abrir; "cancelado" evita mexer no estado se a janela fechar antes
  useEffect(() => {
    let cancelado = false;
    listarTimers()
      .then((lista) => !cancelado && setTimers(lista))
      .catch(() => !cancelado && setErro('Não foi possível carregar seus timers.'));
    return () => {
      cancelado = true;
    };
  }, []);

  // Cria um timer. Só limpa o nome se a API aceitou.
  async function criar(evento) {
    evento.preventDefault();
    const minutosFoco = Number(foco);
    const minutosPausa = Number(pausa || 0);

    if (!nome.trim() || minutosFoco < 1 || minutosPausa < 0) {
      setErro('Dê um nome e informe os minutos de foco.');
      return;
    }

    setErro('');
    try {
      const novo = await criarTimer({ nome: nome.trim(), foco: minutosFoco, pausa: minutosPausa });
      setTimers((lista) => [...lista, novo]);
      setNome('');
    } catch {
      setErro('Não foi possível salvar o timer.');
    }
  }

  // tira da lista na hora e desfaz se a API falhar
  async function remover(id) {
    const anterior = timers;
    setTimers((lista) => lista.filter((timer) => timer.id !== id));
    try {
      await removerTimer(id);
    } catch {
      setTimers(anterior);
      setErro('Não foi possível remover o timer.');
    }
  }

  // idem: marca o padrão na hora e desfaz se falhar
  async function tornarPadrao(id) {
    const anterior = timers;
    setTimers((lista) => lista.map((timer) => ({ ...timer, padrao: timer.id === id })));
    try {
      await definirTimerPadrao(id);
    } catch {
      setTimers(anterior);
      setErro('Não foi possível mudar o timer padrão.');
    }
  }

  return (
    <Modal titulo="Gerenciar timers" onFechar={onFechar} largura="max-w-2xl">
      <div className="space-y-6">
        <section>
          <h3 className="text-base font-semibold text-slate-800">Seus timers</h3>
          <p className="mt-1 text-sm text-slate-500">
            Aparecem como atalhos no timer da Visão Geral. O padrão já vem selecionado ao abrir o app.
          </p>

          {timers.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-5 text-sm text-slate-500">
              Você ainda não salvou nenhum timer. Crie o seu abaixo.
            </p>
          ) : (
            <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
              {timers.map((timer) => (
                <li
                  key={timer.id}
                  className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-800">
                      {timer.nome}
                      {timer.padrao && (
                        <span className="ml-2 rounded-full bg-yellow-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-yellow-900">
                          padrão
                        </span>
                      )}
                    </p>
                    <p className="text-sm text-slate-500">
                      {timer.foco} min de foco{timer.pausa > 0 ? `, ${timer.pausa} min de pausa` : ', sem pausa'}
                    </p>
                  </div>

                  <div className="ml-auto flex items-center gap-3">
                    {!timer.padrao && (
                      <button
                        type="button"
                        onClick={() => tornarPadrao(timer.id)}
                        className="text-sm font-semibold text-brand hover:underline"
                      >
                        Tornar padrão
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => remover(timer.id)}
                      className="text-sm font-semibold text-slate-500 hover:text-slate-800"
                    >
                      Remover
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <form onSubmit={criar} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-base font-semibold text-slate-800">Criar o seu</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_110px_110px_auto]">
            <input
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Nome (ex.: Revisão)"
              aria-label="Nome do timer"
              className={campoCompacto}
            />
            <input
              type="number"
              min="1"
              value={foco}
              onChange={(e) => setFoco(e.target.value)}
              aria-label="Minutos de foco"
              title="Minutos de foco"
              className={campoCompacto}
            />
            <input
              type="number"
              min="0"
              value={pausa}
              onChange={(e) => setPausa(e.target.value)}
              aria-label="Minutos de pausa"
              title="Minutos de pausa"
              className={campoCompacto}
            />
            <button type="submit" className={botaoPrimario}>
              Salvar
            </button>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Foco e pausa em minutos. Com pausa zero, o timer não alterna pro descanso no fim.
          </p>
        </form>

        <Alerta>{erro}</Alerta>
      </div>
    </Modal>
  );
}
