import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { concluirSetup, salvarPreferencias } from '../../services/usuarioService';
import { aplicarPresets } from '../../services/presetService';
import { limparSetupPendente } from '../../services/setupPendente';
import { perguntas } from '../../data/perguntas';

// Estado do questionário do setup. As respostas vão pra API de uma vez, na última pergunta.
export default function useSetupUsuario() {
  const [perguntaAtual, setPerguntaAtual] = useState(0);
  const [respostas, setRespostas] = useState({});
  const [outro, setOutro] = useState('');
  const [escolhendoOutro, setEscolhendoOutro] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const [concluido, setConcluido] = useState(false);
  const [direcao, setDirecao] = useState('avancar'); // pra animação entrar do lado certo
  const [saindo, setSaindo] = useState(false); // true durante a saída da pergunta antiga
  const temporizador = useRef(null);
  const { atualizarUsuario } = useAuth();
  const navigate = useNavigate();

  useEffect(() => () => clearTimeout(temporizador.current), []);

  // Toca a animação de saída (~180ms) e só então troca a pergunta
  function trocarCom(direcaoNova, acao) {
    setDirecao(direcaoNova);
    setSaindo(true);
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => {
      acao();
      setSaindo(false);
    }, 180);
  }

  const pergunta = perguntas[perguntaAtual];
  const ehUltima = perguntaAtual === perguntas.length - 1;

  // se falhar, a tela mostra "Tentar de novo"
  async function enviar(dados) {
    setEnviando(true);
    setErro('');
    try {
      // Guarda no navegador e na API (se a rota não existir, a cópia local garante o Perfil)
      await salvarPreferencias(dados);
      await aplicarPresets(dados); // nunca lança: falha aqui não trava o setup

      // O que vale é isto: marca no backend que o setup acabou, pra não pedir de novo no login
      await concluirSetup();
      limparSetupPendente();
      atualizarUsuario({ setup_completed: true });
      setConcluido(true);
    } catch {
      setErro('Não foi possível salvar suas preferências.');
    } finally {
      setEnviando(false);
    }
  }

  // Guarda a resposta e avança (na última, envia). "extra" leva o texto digitado em "Outro".
  function responder(valor, extra = {}) {
    const novas = { ...respostas, [pergunta.id]: valor, ...extra };
    // trocou de "Outro" pra outra área: descarta o texto antigo
    if (pergunta.id === 'area' && valor !== 'Outro') delete novas.areaOutro;
    setRespostas(novas);
    setEscolhendoOutro(false);

    if (ehUltima) {
      enviar(novas);
    } else {
      trocarCom('avancar', () => setPerguntaAtual((atual) => atual + 1));
    }
  }

  // Clicou numa opção. "Outro" abre o campo de texto em vez de avançar.
  function escolher(opcao) {
    if (saindo) return;
    if (opcao === 'Outro') {
      setEscolhendoOutro(true);
      return;
    }
    responder(opcao);
  }

  // Confirma o texto digitado em "Outro" (ignora se estiver vazio).
  function confirmarOutro(e) {
    e.preventDefault();
    const texto = outro.trim();
    if (!texto) return;
    responder('Outro', { areaOutro: texto });
  }

  // "Pular por agora": conclui o setup sem respostas e vai pro painel.
  // Sem isso a RotaPrivada devolvia a pessoa pro setup. Se a API falhar, pula mesmo assim
  // (o backend vai pedir de novo no próximo login).
  async function pular() {
    if (enviando) return;
    await concluirSetup().catch(() => {});
    limparSetupPendente();
    atualizarUsuario({ setup_completed: true });
    navigate('/dashboard', { replace: true });
  }

  function voltar() {
    if (saindo) return;
    setErro('');
    setEscolhendoOutro(false);
    trocarCom('voltar', () => setPerguntaAtual((atual) => Math.max(0, atual - 1)));
  }

  return {
    perguntas,
    pergunta,
    perguntaAtual,
    respostas,
    outro,
    setOutro,
    escolhendoOutro,
    direcao,
    saindo,
    enviando,
    erro,
    concluido,
    enviar,
    escolher,
    confirmarOutro,
    pular,
    voltar,
  };
}
