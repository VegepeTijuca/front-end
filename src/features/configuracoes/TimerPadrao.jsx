import { useCallback, useEffect, useState } from 'react';
import Alerta from '../../ui/Alerta';
import { botaoContorno, campo } from '../../ui/classes';
import GerenciarTimers from '../timer/GerenciarTimers';
import { definirTimerPadrao, listarTimers } from '../../services/timerService';

// Escolhe qual timer já vem preenchido em "Iniciar estudos". Criar e apagar timers fica em "Gerenciar timers".
export default function TimerPadrao() {
  const [timers, setTimers] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [gerenciando, setGerenciando] = useState(false);

  const carregar = useCallback(async () => {
    try {
      setTimers(await listarTimers());
      setErro('');
    } catch {
      setErro('Não foi possível carregar seus timers.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  async function escolher(evento) {
    await definirTimerPadrao(evento.target.value || null);
    carregar();
  }

  function fechar() {
    setGerenciando(false);
    carregar(); // a pessoa pode ter criado, apagado ou trocado o padrão lá dentro
  }

  const padrao = timers.find((timer) => timer.padrao);

  return (
    <>
      <Alerta className="mb-4">{erro}</Alerta>

      <div className="flex flex-wrap items-end gap-3">
        {timers.length > 0 ? (
          <div className="min-w-0 max-w-sm flex-1 basis-64">
            <label htmlFor="timer-padrao" className="block text-sm font-semibold text-slate-900">
              Timer ao iniciar os estudos
            </label>
            <select id="timer-padrao" value={padrao?.id ?? ''} onChange={escolher} className={`${campo} mt-2`}>
              <option value="">Nenhum (eu escolho na hora)</option>
              {timers.map((timer) => (
                <option key={timer.id} value={timer.id}>
                  {timer.nome} · {timer.foco} min de foco{timer.pausa > 0 ? ` e ${timer.pausa} de pausa` : ''}
                </option>
              ))}
            </select>
          </div>
        ) : (
          !carregando && <p className="text-sm text-slate-600">Você ainda não tem timers salvos.</p>
        )}

        <button type="button" onClick={() => setGerenciando(true)} className={botaoContorno}>
          Gerenciar timers
        </button>
      </div>

      {gerenciando && <GerenciarTimers onFechar={fechar} />}
    </>
  );
}
