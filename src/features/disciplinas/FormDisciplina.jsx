import { useId, useState } from 'react';
import { criarDisciplina } from '../../services/disciplinaService';
import Modal from '../../ui/Modal';
import Alerta from '../../ui/Alerta';
import { botaoDiscreto, botaoPrimario, campo } from '../../ui/classes';

// Modal "Nova disciplina". Quem usa decide quando mostrar: {aberto && <FormDisciplina ... />}
export default function FormDisciplina({ onFechar, onCriada }) {
  const idBase = useId(); // id único pra ligar label e campo
  const [disciplina, setDisciplina] = useState({ name: '', descricao: '' });
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');

  // um handler pra todos os campos (o "name" do input é a chave)
  function aoAlterar(e) {
    const { name, value } = e.target;
    setDisciplina((atual) => ({ ...atual, [name]: value }));
  }

  // se falhar, mostra o motivo e destrava o botão
  async function enviar(e) {
    e.preventDefault();
    setEnviando(true);
    setErro('');

    try {
      await criarDisciplina({
        name: disciplina.name.trim(),
        descricao: disciplina.descricao.trim(),
      });
      onCriada?.();
      onFechar();
    } catch (err) {
      const msg = err.response?.data?.error;
      setErro((typeof msg === 'string' ? msg : msg?.message) ?? 'Não foi possível cadastrar a disciplina.');
      setEnviando(false);
    }
  }

  // não fecha enquanto envia
  const fechar = () => {
    if (!enviando) onFechar();
  };

  return (
    <Modal
      titulo="Nova disciplina"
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
            {enviando ? 'Cadastrando...' : 'Cadastrar disciplina'}
          </button>
        </>
      }
    >
      {/* o botão Criar fica no rodapé do Modal; form={id} liga ele a este formulário */}
      <form id={`${idBase}-form`} onSubmit={enviar} className="space-y-5">
        <p className="-mt-2 text-sm text-slate-500">
          Cadastre a matéria. Os conteúdos (ex.: trigonometria) você adiciona dentro dela depois.
        </p>

        <div className="space-y-1.5">
          <label htmlFor={`${idBase}-name`} className="block text-sm font-semibold text-slate-900">
            Nome da disciplina
          </label>
          <input
            type="text"
            id={`${idBase}-name`}
            name="name"
            data-autofocus
            placeholder="Ex.: Matemática"
            value={disciplina.name}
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
            placeholder="Descrição da disciplina"
            value={disciplina.descricao}
            onChange={aoAlterar}
            className={campo}
          />
        </div>

        <Alerta>{erro}</Alerta>
      </form>
    </Modal>
  );
}
