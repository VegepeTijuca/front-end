import { useState } from 'react';
import { Plus } from 'lucide-react';
import CabecalhoPagina from '../ui/CabecalhoPagina';
import Alerta from '../ui/Alerta';
import BotaoFlutuante from '../ui/BotaoFlutuante';
import FormDisciplina from '../features/disciplinas/FormDisciplina';
import ListaDisciplinas from '../features/disciplinas/ListaDisciplinas';
import EstadoVazioDisciplinas from '../features/disciplinas/EstadoVazioDisciplinas';
import useDisciplinas from '../features/disciplinas/useDisciplinas';

// Página /disciplinas. Cada card busca os próprios conteúdos, aqui só vêm as disciplinas.
export default function Disciplinas() {
  const { disciplinas, carregando, erro, recarregar } = useDisciplinas();
  const [formAberto, setFormAberto] = useState(false);

  // Depois de criar: atualiza a lista e fecha a janela
  function aoCriar() {
    recarregar();
    setFormAberto(false);
  }

  return (
    // coluna centralizada, pras linhas não ficarem compridas no notebook
    <main className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8 sm:px-6 md:px-12">
      <CabecalhoPagina
        titulo="Disciplinas"
        descricao="Cadastre suas matérias e, dentro de cada uma, os conteúdos que quer estudar."
        ajuda="disciplinas"
      />

      <Alerta>{erro}</Alerta>

      {carregando && <p className="text-sm text-slate-500">Carregando disciplinas...</p>}

      {!carregando && !erro && disciplinas.length === 0 && <EstadoVazioDisciplinas />}

      {disciplinas.length > 0 && <ListaDisciplinas disciplinas={disciplinas} onAlterada={recarregar} />}

      <BotaoFlutuante rotulo="Nova disciplina" icone={<Plus className="h-8 w-8" />} onClick={() => setFormAberto(true)} />

      {formAberto && <FormDisciplina onFechar={() => setFormAberto(false)} onCriada={aoCriar} />}
    </main>
  );
}
