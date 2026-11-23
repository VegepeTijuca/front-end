import MolduraSetup from './MolduraSetup';
import PerguntaSetup from './PerguntaSetup';
import SetupConcluido from './SetupConcluido';
import useSetupUsuario from './useSetupUsuario';

// Setup inicial: perguntas sobre como a pessoa estuda e, no fim, a tela de "tudo pronto".
// O andamento (pergunta atual, respostas, envio) fica no hook useSetupUsuario.
export default function FormSetupUsuario() {
  const setup = useSetupUsuario();

  return <MolduraSetup>{setup.concluido ? <SetupConcluido /> : <PerguntaSetup setup={setup} />}</MolduraSetup>;
}
