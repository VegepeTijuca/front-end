import { useState } from 'react';
import { atualizarDisciplina, removerDisciplina } from '../../services/disciplinaService';

// Editar no lugar e excluir (com confirmação) uma disciplina. "onAlterada" recarrega a lista.
export default function useEdicaoDisciplina({ id, nomeDisciplina, descricao, onAlterada }) {
  const [editando, setEditando] = useState(false);
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false);
  // cópia pra digitar sem mexer no original até salvar
  const [nome, setNome] = useState(nomeDisciplina);
  const [desc, setDesc] = useState(descricao);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  // abre a edição com os valores atuais
  function abrirEdicao() {
    setNome(nomeDisciplina);
    setDesc(descricao);
    setErro('');
    setEditando(true);
  }

  function cancelarEdicao() {
    setEditando(false);
  }

  async function salvarEdicao(e) {
    e.preventDefault();
    if (!nome.trim()) {
      setErro('Informe o nome da disciplina.');
      return;
    }

    setSalvando(true);
    setErro('');
    try {
      await atualizarDisciplina(id, { name: nome.trim(), descricao: desc.trim() });
      setEditando(false);
      onAlterada?.();
    } catch {
      setErro('Não foi possível salvar as alterações.');
    } finally {
      setSalvando(false);
    }
  }

  // depois de excluir a disciplina some ao recarregar a lista
  async function excluir() {
    setSalvando(true);
    setErro('');
    try {
      await removerDisciplina(id);
      onAlterada?.();
    } catch {
      setErro('Não foi possível excluir a disciplina.');
      setConfirmandoExclusao(false);
      setSalvando(false);
    }
  }

  // tudo que o card e os botões precisam
  return {
    editando,
    confirmandoExclusao,
    nome,
    setNome,
    desc,
    setDesc,
    salvando,
    erro,
    abrirEdicao,
    cancelarEdicao,
    salvarEdicao,
    pedirExclusao: () => setConfirmandoExclusao(true),
    cancelarExclusao: () => setConfirmandoExclusao(false),
    excluir,
  };
}
