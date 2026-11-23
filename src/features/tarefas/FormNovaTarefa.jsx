import { useState } from 'react';
import { botaoPrimario, campo } from '../../ui/classes';

// Campo + botão pra adicionar tarefa. Se o servidor recusar, o texto volta pro campo.
export default function FormNovaTarefa({ onAdicionar }) {
  const [nome, setNome] = useState('');

  async function enviar(e) {
    e.preventDefault();
    const texto = nome.trim();
    if (!texto) return;

    // limpa o campo na hora e devolve o texto se der erro
    setNome('');
    if (!(await onAdicionar(texto))) setNome(texto);
  }

  return (
    <form onSubmit={enviar} className="mt-6 flex flex-col gap-3 sm:flex-row">
      <input
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Ex.: Resolver a lista de exercícios"
        aria-label="Nova tarefa"
        className={`${campo} sm:flex-1`}
      />
      <button type="submit" className={`${botaoPrimario} sm:px-8`}>
        Adicionar
      </button>
    </form>
  );
}
