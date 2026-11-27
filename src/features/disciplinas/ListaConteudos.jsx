import { useEffect, useState } from 'react';
import { botaoMini } from '../../ui/classes';
import { BotaoIcone } from '../../ui/Icones';
import { COR_PADRAO } from './cores';
import Colapsavel from '../../ui/Colapsavel';
import { atualizarConteudo, listarConteudos, removerConteudo } from '../../services/conteudoService';

// Conteúdos de uma disciplina, com editar o título e excluir na linha. "versao" muda ao criar um conteúdo.
export default function ListaConteudos({ disciplina_id, versao = 0, cor = COR_PADRAO }) {
  const [conteudos, setConteudos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  // "recarga" muda depois de editar ou excluir
  const [recarga, setRecarga] = useState(0);
  const [editandoId, setEditandoId] = useState(null); // id do conteúdo em edição (só um por vez)
  const [nomeEditado, setNomeEditado] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [erroAcao, setErroAcao] = useState('');

  // busca ao abrir e quando "versao" ou "recarga" mudam; "cancelado" evita mexer no estado se a tela já saiu
  useEffect(() => {
    let cancelado = false;

    listarConteudos(disciplina_id)
      .then((dados) => {
        if (cancelado) return;
        setConteudos(dados);
        setErro(null);
      })
      .catch(() => {
        if (!cancelado) setErro('Não foi possível carregar os conteúdos.');
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });

    return () => {
      cancelado = true;
    };
  }, [disciplina_id, versao, recarga]);

  // abre a edição com o título atual
  function comecarEdicao(c) {
    setErroAcao('');
    setEditandoId(c.id);
    setNomeEditado(c.name);
  }

  // salva o título novo (a descrição não muda) e recarrega
  async function salvar(e, c) {
    e.preventDefault();
    if (!nomeEditado.trim()) return;

    setSalvando(true);
    setErroAcao('');
    try {
      await atualizarConteudo(c.id, { name: nomeEditado.trim(), descricao: c.descricao ?? '' });
      setEditandoId(null);
      setRecarga((n) => n + 1);
    } catch {
      setErroAcao('Não foi possível salvar o conteúdo.');
    } finally {
      setSalvando(false);
    }
  }

  // exclui e recarrega
  async function excluir(c) {
    setSalvando(true);
    setErroAcao('');
    try {
      await removerConteudo(c.id);
      setRecarga((n) => n + 1);
    } catch {
      setErroAcao('Não foi possível excluir o conteúdo.');
    } finally {
      setSalvando(false);
    }
  }

  // "Carregando" só na primeira vez; nas recargas a lista antiga fica (sem piscar)
  if (carregando && conteudos.length === 0) return <p className="mt-3 text-sm text-slate-500">Carregando...</p>;
  if (erro) return <p role="alert" className="mt-3 text-sm text-aviso">{erro}</p>;
  if (conteudos.length === 0) return <p className="mt-3 text-sm text-slate-500">Nenhum conteúdo ainda.</p>;

  return (
    <>
      <ul className="mt-3 space-y-1 rounded-lg bg-slate-50 p-3">
        {conteudos.map((c) => (
          <li key={c.id} className="flex min-h-8 animate-fade-in items-center justify-between gap-2">
            {editandoId === c.id ? (
              <form
                key="edicao"
                onSubmit={(e) => salvar(e, c)}
                onKeyDown={(e) => e.key === 'Escape' && setEditandoId(null)}
                className="flex flex-1 items-center gap-2"
              >
                <input
                  autoFocus
                  value={nomeEditado}
                  onChange={(e) => setNomeEditado(e.target.value)}
                  aria-label="Título do conteúdo"
                  className="min-w-0 flex-1 rounded border border-slate-300 bg-white px-2 py-1 text-sm outline-none focus:border-brand"
                />
                <button key="salvar" type="submit" disabled={salvando} className={`${botaoMini} bg-brand text-white hover:bg-brand-dark`}>
                  Salvar
                </button>
                <button key="cancelar" type="button" onClick={() => setEditandoId(null)} className={`${botaoMini} text-slate-600 hover:bg-slate-200`}>
                  Cancelar
                </button>
              </form>
            ) : (
              <>
                <span className="flex min-w-0 flex-1 items-start gap-2 break-words">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: cor }} aria-hidden="true" />
                  {c.name}
                </span>
                <span className="flex shrink-0 gap-1 animate-fade-in">
                  <BotaoIcone
                    key="editar"
                    tipo="editar"
                    rotulo={`Editar "${c.name}"`}
                    dica="Editar título"
                    onClick={() => comecarEdicao(c)}
                    className="h-8 w-8"
                  />
                  <BotaoIcone
                    key="excluir"
                    tipo="excluir"
                    rotulo={`Excluir "${c.name}"`}
                    dica="Excluir conteúdo"
                    onClick={() => excluir(c)}
                    disabled={salvando}
                    className="h-8 w-8"
                  />
                </span>
              </>
            )}
          </li>
        ))}
      </ul>
      <Colapsavel aberto={!!erroAcao}>
        <p role="alert" className="pt-2 text-sm text-aviso">{erroAcao}</p>
      </Colapsavel>
    </>
  );
}
