import { useEffect, useRef, useState } from 'react';
import { botaoDiscreto, campoCompacto } from '../../ui/classes';

// Janela pra criar, editar e excluir eventos (usa <dialog>, como o Modal).
// inicial: { id?, title, date 'YYYY-MM-DD', time 'HH:mm' ou '' }. onExcluir só aparece ao editar.
// erro vem do servidor; salvando é true enquanto a requisição roda.
export default function ModalEvento({ inicial, onSalvar, onExcluir, onFechar, erro = '', salvando = false }) {
  const [titulo, setTitulo] = useState(inicial.title ?? '');
  const [data, setData] = useState(inicial.date ?? '');
  const [hora, setHora] = useState(inicial.time ?? '');
  const [erroLocal, setErroLocal] = useState('');

  const dialogRef = useRef(null);
  // lembra se o clique começou no fundo (ver onMouseDown abaixo)
  const comecouNoFundo = useRef(false);

  // com id é edição; sem id é evento novo
  const editando = Boolean(inicial.id);

  // abre como modal assim que monta
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // confere título e data antes de salvar
  function enviar(e) {
    e.preventDefault();
    const tituloLimpo = titulo.trim();

    if (!tituloLimpo) {
      setErroLocal('Informe um título para o evento.');
      return;
    }
    if (!data) {
      setErroLocal('Informe a data do evento.');
      return;
    }

    setErroLocal('');
    onSalvar({ id: inicial.id, title: tituloLimpo, date: data, time: hora });
  }

  // erro de validação tem prioridade sobre o do servidor
  const mensagem = erroLocal || erro;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="titulo-modal-evento"
      // Esc: impede o <dialog> de fechar sozinho e deixa quem usa desmontar o modal
      onCancel={(e) => {
        e.preventDefault();
        onFechar();
      }}
      // só fecha se o clique começou e terminou no fundo (arrastar texto pra fora não fecha)
      onMouseDown={(e) => {
        comecouNoFundo.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && comecouNoFundo.current) onFechar();
      }}
      className="m-auto w-full max-w-md rounded-3xl bg-transparent p-0 open:animate-pop backdrop:bg-slate-900/40 backdrop:backdrop-blur-[2px]"
    >
      <form onSubmit={enviar} noValidate className="rounded-3xl bg-white p-6 shadow-2xl">
        <h3 id="titulo-modal-evento" className="mb-5 text-xl font-bold text-navy">
          {editando ? 'Editar evento' : 'Novo evento'}
        </h3>

        <label className="mb-4 block">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Título</span>
          <input
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ex.: prova de matemática"
            className={campoCompacto}
          />
        </label>

        <div className="mb-6 grid grid-cols-2 gap-3">
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-slate-700">Data</span>
            <input type="date" value={data} onChange={(e) => setData(e.target.value)} className={campoCompacto} />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-slate-700">
              Hora <span className="font-normal text-slate-400">(opcional)</span>
            </span>
            <input type="time" value={hora} onChange={(e) => setHora(e.target.value)} className={campoCompacto} />
          </label>
        </div>

        {mensagem && (
          <p role="alert" className="mb-4 text-sm text-aviso">
            {mensagem}
          </p>
        )}

        <div className="flex items-center gap-3">
          {editando && (
            <button
              type="button"
              disabled={salvando}
              onClick={() => onExcluir(inicial.id)}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-aviso transition hover:bg-tj-orange/10 disabled:opacity-60"
            >
              Excluir
            </button>
          )}
          <div className="ml-auto flex gap-3">
            <button type="button" onClick={onFechar} className={botaoDiscreto}>
              Cancelar
            </button>
            <button
              type="submit"
              disabled={salvando}
              className="rounded-xl bg-navy px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:opacity-60"
            >
              {salvando ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </div>
      </form>
    </dialog>
  );
}
