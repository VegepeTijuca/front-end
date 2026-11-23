import { useEffect, useState } from 'react';
import { atualizarTarefa, criarTarefa, listarTarefas, removerTarefa } from '../../services/tarefaService';

// Lista de tarefas: carrega, adiciona, marca e remove. A tela muda na hora e desfaz se o servidor recusar.
// "onMudou" avisa a página (pro resumo atualizar).
export default function useTarefas({ onMudou } = {}) {
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  // carrega ao abrir; "cancelado" evita mexer no estado se a tela já fechou
  useEffect(() => {
    let cancelado = false;

    listarTarefas()
      .then((lista) => {
        if (!cancelado) setTarefas(lista);
      })
      .catch((falha) => {
        if (!cancelado) {
          // o servidor pode mandar o motivo em lugares diferentes; tenta os dois
          const detalhes = falha?.details ?? falha?.response?.data?.details;
          setErro(
            detalhes
              ? `Não foi possível carregar as tarefas: ${detalhes}`
              : 'Não foi possível carregar as tarefas.'
          );
        }
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });

    return () => {
      cancelado = true;
    };
  }, []);

  // devolve false se falhar (o formulário mantém o texto)
  async function adicionar(nome) {
    setErro('');
    try {
      const nova = await criarTarefa(nome);
      setTarefas((list) => [...list, nova]);
      onMudou?.();
      return true;
    } catch {
      setErro('Não foi possível adicionar a tarefa.');
      return false;
    }
  }

  // muda campos da tarefa (ex.: { done: true }); guarda a lista antiga pra desfazer
  async function atualizar(id, patch) {
    const anterior = tarefas;
    setErro('');
    setTarefas((list) => list.map((t) => (t.id === id ? { ...t, ...patch } : t)));
    try {
      await atualizarTarefa(id, patch);
      onMudou?.();
    } catch {
      setTarefas(anterior);
      setErro('Não foi possível atualizar a tarefa.');
    }
  }

  // tira da lista na hora e volta se o servidor falhar
  async function remover(id) {
    const anterior = tarefas;
    setErro('');
    setTarefas((list) => list.filter((t) => t.id !== id));
    try {
      await removerTarefa(id);
      onMudou?.();
    } catch {
      setTarefas(anterior);
      setErro('Não foi possível excluir a tarefa.');
    }
  }

  return { tarefas, carregando, erro, adicionar, atualizar, remover };
}
