import { useId, useState } from 'react';
import { criarConteudo } from '../../services/conteudoService';
import Modal from '../../ui/Modal';
import Alerta from '../../ui/Alerta';
import { botaoDiscreto, botaoPrimario, campo } from '../../ui/classes';

// Modal "Novo conteúdo" (a disciplina vem do card que abriu).
export default function FormConteudo({ disciplina_id, nomeDisciplina, onFechar, onCriado }) {
  const idBase = useId(); // id único pra ligar label e campo
  const [dadosConteudo, setDadosConteudo] = useState({ name: '', descricao: '' });
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');

  // um handler pra todos os campos (o "name" do input é a chave)
  function aoAlterar(e) {
    const { name, value } = e.target;
    setDadosConteudo((antigos) => ({ ...antigos, [name]: value }));
  }

  // se falhar, mostra o motivo e destrava o botão
  async function enviar(e) {
    e.preventDefault();
    setEnviando(true);
    setErro('');

    try {
      // disciplina_id é o que liga o conteúdo à disciplina (igual ao presetService)
      await criarConteudo({
        name: dadosConteudo.name.trim(),
        descricao: dadosConteudo.descricao.trim(),
        disciplina_id,
      });
      onCriado?.(); // o card recarrega a lista e fecha o modal
    } catch (err) {
      const msg = err.response?.data?.error;
      setErro((typeof msg === 'string' ? msg : msg?.message) ?? 'Não foi possível criar o conteúdo.');
      setEnviando(false);
    }
  }

  // não fecha enquanto envia
  const fechar = () => {
    if (!enviando) onFechar();
  };

  return (
    <Modal
      titulo="Novo conteúdo"
      onFechar={fechar}
      rodape={
        <>
          <button
            type="button"
            onClick={fechar}
            disabled={enviando}
            className={botaoDiscreto}
          >
            Cancelar
          </button>
          <button
            type="submit"
            form={`${idBase}-form`}
            disabled={enviando}
            className={botaoPrimario}
          >
            {enviando ? 'Criando...' : 'Criar conteúdo'}
          </button>
        </>
      }
    >
      {/* o botão Criar fica no rodapé do Modal; form={id} liga ele a este formulário */}
      <form id={`${idBase}-form`} onSubmit={enviar} className="space-y-5">
        {nomeDisciplina && (
          <p className="-mt-2 text-sm text-slate-500">Será adicionado em {nomeDisciplina}.</p>
        )}

        <div className="space-y-1.5">
          <label htmlFor={`${idBase}-name`} className="block text-sm font-semibold text-slate-900">
            Título do conteúdo
          </label>
          <input
            type="text"
            id={`${idBase}-name`}
            name="name"
            data-autofocus
            placeholder="Ex.: Trigonometria"
            value={dadosConteudo.name}
            onChange={aoAlterar}
            required
            className={campo}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${idBase}-descricao`} className="block text-sm font-semibold text-slate-900">
            Descrição <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <input
            type="text"
            id={`${idBase}-descricao`}
            name="descricao"
            placeholder="Descrição do conteúdo"
            value={dadosConteudo.descricao}
            onChange={aoAlterar}
            className={campo}
          />
        </div>

        <Alerta>{erro}</Alerta>
      </form>
    </Modal>
  );
}
