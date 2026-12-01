// Campo que imita o texto: só ganha fundo e borda ao editar. O -mx-2 compensa o px-2, então nada pula.
const campoInline =
  'block w-[calc(100%+1rem)] -mx-2 rounded-lg border border-slate-300 bg-white px-2 py-0.5 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15';

// Nome e descrição da disciplina: texto normal ou campos de edição no mesmo lugar.
// "edicao" vem do useEdicaoDisciplina; "cor" pinta o ✦.
export default function DadosDisciplina({ edicao, nomeDisciplina, descricao, cor }) {
  if (edicao.editando) {
    return (
      <div className="animate-fade-in">
        <input
          autoFocus
          value={edicao.nome}
          onChange={(e) => edicao.setNome(e.target.value)}
          aria-label="Nome da disciplina"
          required
          className={`${campoInline} text-lg font-bold text-navy`}
        />
        <input
          value={edicao.desc}
          onChange={(e) => edicao.setDesc(e.target.value)}
          aria-label="Descrição da disciplina"
          placeholder="Descrição (opcional)"
          className={`${campoInline} mt-0.5 text-sm text-slate-500`}
        />
      </div>
    );
  }

  return (
    <>
      {/* border transparente = mesmo tamanho do campo de edição */}
      <h2 className="flex items-center gap-2 border border-transparent px-2 py-0.5 -mx-2 text-lg font-bold text-navy">
        <span className="min-w-0 break-words">{nomeDisciplina}</span>
        <span className="shrink-0" style={{ color: cor }} aria-hidden="true">
          ✦
        </span>
      </h2>
      {descricao && (
        <p className="mt-0.5 border border-transparent px-2 py-0.5 -mx-2 text-sm break-words text-slate-500">{descricao}</p>
      )}
    </>
  );
}
