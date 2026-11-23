import useTarefas from './useTarefas';
import ItemTarefa from './ItemTarefa';
import FormNovaTarefa from './FormNovaTarefa';
import Alerta from '../../ui/Alerta';

// Cartão de tarefas: lista, estado vazio e campo pra adicionar. A lógica fica no useTarefas.
export default function ListaTarefas({ onMudou }) {
  const { tarefas, carregando, erro, adicionar, atualizar, remover } = useTarefas({ onMudou });

  return (
    <section className="rounded-[28px] bg-white px-6 py-8 shadow-[0_10px_40px_rgba(15,23,42,0.08)] sm:px-10">
      <h2 className="text-3xl font-bold text-navy">Tarefas</h2>
      <p className="mb-5 mt-1 text-sm text-slate-500">Marque o quadrado ao concluir uma tarefa.</p>

      <Alerta className="mb-4">{erro}</Alerta>

      {/* três estados da lista: carregando, vazia ou com tarefas */}
      {carregando && <p className="py-8 text-center text-sm text-slate-500">Carregando tarefas...</p>}

      {!carregando && tarefas.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-200 px-6 py-8 text-center">
          <p className="font-semibold text-slate-700">Nenhuma tarefa ainda</p>
          <p className="mt-1 text-sm text-slate-500">
            Escreva o que precisa fazer no campo abaixo e clique em Adicionar.
          </p>
        </div>
      )}

      <ul className="flex flex-col gap-3">
        {tarefas.map((tarefa, i) => (
          <ItemTarefa key={tarefa.id} tarefa={tarefa} indice={i} onAtualizar={atualizar} onRemover={remover} />
        ))}
      </ul>

      <FormNovaTarefa onAdicionar={adicionar} />
    </section>
  );
}
