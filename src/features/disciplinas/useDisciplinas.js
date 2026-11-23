import { useCallback, useEffect, useState } from 'react';
import { listarDisciplinas } from '../../services/disciplinaService';

// Carrega as disciplinas e devolve "recarregar", pra chamar depois de criar, editar ou excluir.
export default function useDisciplinas() {
  const [disciplinas, setDisciplinas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  // useCallback: o useEffect abaixo não roda de novo à toa
  const recarregar = useCallback(async () => {
    try {
      setDisciplinas(await listarDisciplinas());
      setErro('');
    } catch {
      setErro('Não foi possível carregar as disciplinas.');
    } finally {
      setCarregando(false); // só a primeira carga mostra "carregando"
    }
  }, []);

  // busca ao abrir a página
  useEffect(() => {
    recarregar();
  }, [recarregar]);

  return { disciplinas, carregando, erro, recarregar };
}
