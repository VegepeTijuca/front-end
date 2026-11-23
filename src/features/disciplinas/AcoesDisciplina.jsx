import { botaoPilulaDiscreto, botaoPilulaLink, botaoPilulaPrimario } from '../../ui/classes';

// Botões do card: editando, confirmando exclusão ou normal. A key do div troca junto, pros botões não se misturarem.
export default function AcoesDisciplina({ edicao }) {
  const { editando, confirmandoExclusao, salvando } = edicao;

  return (
    <div
      key={editando ? 'e' : confirmandoExclusao ? 'c' : 'n'}
      className="flex shrink-0 flex-wrap items-center gap-1 animate-fade-in"
    >
      {editando ? (
        <>
          {/* key própria em cada botão: sem ela o type=submit vazava pro "Editar" */}
          <button key="salvar" type="submit" disabled={salvando} className={botaoPilulaPrimario}>
            {salvando ? 'Salvando...' : 'Salvar'}
          </button>
          <button key="cancelar" type="button" onClick={edicao.cancelarEdicao} className={botaoPilulaDiscreto}>
            Cancelar
          </button>
        </>
      ) : confirmandoExclusao ? (
        <>
          <span className="text-sm text-slate-600">Excluir com os conteúdos?</span>
          <button key="sim" type="button" onClick={edicao.excluir} disabled={salvando} className={botaoPilulaPrimario}>
            Sim
          </button>
          <button key="nao" type="button" onClick={edicao.cancelarExclusao} className={botaoPilulaDiscreto}>
            Não
          </button>
        </>
      ) : (
        <>
          <button
            key="editar"
            type="button"
            onClick={edicao.abrirEdicao}
            title="Mudar nome e descrição"
            className={botaoPilulaLink}
          >
            Editar
          </button>
          <button
            key="excluir"
            type="button"
            onClick={edicao.pedirExclusao}
            title="Apaga a disciplina e os conteúdos dela"
            className={botaoPilulaDiscreto}
          >
            Excluir
          </button>
        </>
      )}
    </div>
  );
}
