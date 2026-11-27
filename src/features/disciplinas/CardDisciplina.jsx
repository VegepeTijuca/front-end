import { useState } from 'react';
import FormConteudo from './FormConteudo';
import ListaConteudos from './ListaConteudos';
import DadosDisciplina from './DadosDisciplina';
import AcoesDisciplina from './AcoesDisciplina';
import useEdicaoDisciplina from './useEdicaoDisciplina';
import Colapsavel from '../../ui/Colapsavel';
import { COR_PADRAO } from './cores';

// Uma disciplina: nome, descrição, editar/excluir e os conteúdos. "onAlterada" faz a página recarregar a lista.
export default function CardDisciplina({ id, nomeDisciplina, descricao = '', cor = COR_PADRAO, onAlterada }) {
  const [formConteudoAberto, setFormConteudoAberto] = useState(false);
  const [conteudosAbertos, setConteudosAbertos] = useState(false);
  // sobe a cada conteúdo criado, e a lista busca de novo
  const [versao, setVersao] = useState(0);
  // lógica de editar/excluir
  const edicao = useEdicaoDisciplina({ id, nomeDisciplina, descricao, onAlterada });

  return (
    // sem borda: o filete (divide-y) da lista separa os itens
    <div className="py-5">
      {/* edição no lugar: os campos ocupam o lugar do título/descrição */}
      <form
        onSubmit={edicao.salvarEdicao}
        // Esc cancela a edição (stopPropagation não deixa fechar um modal por trás)
        onKeyDown={(e) => {
          if (e.key === 'Escape' && edicao.editando) {
            e.stopPropagation();
            edicao.cancelarEdicao();
          }
        }}
        className="flex flex-wrap items-start justify-between gap-3"
      >
        <div className="min-w-0 flex-1">
          <DadosDisciplina edicao={edicao} nomeDisciplina={nomeDisciplina} descricao={descricao} cor={cor} />
        </div>

        <AcoesDisciplina edicao={edicao} />
      </form>

      <Colapsavel aberto={!!edicao.erro}>
        <p role="alert" className="pt-2 text-sm text-aviso">
          {edicao.erro}
        </p>
      </Colapsavel>

      <div className="mt-3">
        <button
          type="button"
          aria-expanded={conteudosAbertos}
          aria-controls={`conteudos-${id}`}
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-navy transition hover:bg-slate-50 active:scale-[0.98]"
          onClick={() => setConteudosAbertos((aberto) => !aberto)}
        >
          <span aria-hidden="true">{conteudosAbertos ? '▾' : '▸'}</span>
          {conteudosAbertos ? 'Ocultar conteúdos' : 'Mostrar conteúdos'}
        </button>
      </div>

      {conteudosAbertos && (
        <div id={`conteudos-${id}`} className="mt-2">
          <ListaConteudos disciplina_id={id} versao={versao} cor={cor} />
          <button
            type="button"
            aria-haspopup="dialog"
            className="mt-3 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-navy transition hover:bg-slate-50 active:scale-[0.98]"
            onClick={() => setFormConteudoAberto(true)}
          >
            Adicionar conteúdo
          </button>
        </div>
      )}

      {/* a disciplina já vem deste card */}
      {formConteudoAberto && (
        <FormConteudo
          disciplina_id={id}
          nomeDisciplina={nomeDisciplina}
          onFechar={() => setFormConteudoAberto(false)}
          onCriado={() => {
            setVersao((v) => v + 1);
            setFormConteudoAberto(false);
          }}
        />
      )}
    </div>
  );
}
