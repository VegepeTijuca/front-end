import { botaoPilulaDiscreto, botaoPilulaPrimario } from '../../ui/classes';
import { BotaoIcone } from '../../ui/Icones';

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
          <BotaoIcone
            key="editar"
            tipo="editar"
            rotulo="Editar disciplina"
            dica="Mudar nome e descrição"
            onClick={edicao.abrirEdicao}
          />
          <BotaoIcone
            key="excluir"
            tipo="excluir"
            rotulo="Excluir disciplina"
            dica="Apaga a disciplina e os conteúdos dela"
            onClick={edicao.pedirExclusao}
          />
        </>
      )}
    </div>
  );
}
