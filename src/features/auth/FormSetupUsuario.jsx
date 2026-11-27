import MolduraSetup from './MolduraSetup';
import PerguntaSetup from './PerguntaSetup';
import SetupConcluido from './SetupConcluido';
import useSetupUsuario from './useSetupUsuario';

// Setup inicial: perguntas sobre como a pessoa estuda e, no fim, a tela de "tudo pronto".
// O andamento (pergunta atual, respostas, envio) fica no hook useSetupUsuario.
export default function FormSetupUsuario() {
  const setup = useSetupUsuario();
  const { perguntas, perguntaAtual, concluido } = setup;

  // No passo 2 o cartão mostra em qual pergunta a pessoa está; no 3, o painel vira "tudo pronto"
  const detalhe = concluido
    ? undefined
    : {
        atual: perguntaAtual + 1,
        total: perguntas.length,
        texto: `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`,
      };

  return (
    <MolduraSetup passo={concluido ? 3 : 2} detalhe={detalhe}>
      {concluido ? <SetupConcluido /> : <PerguntaSetup setup={setup} />}
    </MolduraSetup>
  );
}
