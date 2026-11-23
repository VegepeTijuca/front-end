import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { login } from '../../services/authService';
import { mensagemErro } from '../../services/api';
import useAuth from '../../hooks/useAuth';
import AuthLayout from './AuthLayout';
import CabecalhoAuth from './CabecalhoAuth';
import CampoAuth from './CampoAuth';
import BotaoGoogle from './BotaoGoogle';
import BotaoVisitante from './BotaoVisitante';
import { botaoAuth, linkAuth } from '../../ui/classes';

// Texto do painel azul
const PAINEL = (
  <>
    <h1 className="mt-10 max-w-md text-6xl font-extrabold leading-[1.1] tracking-tight">
      Bem-vindo de volta ao CL<span className="font-bold">Ʌ</span>SS.ME!<span aria-hidden="true">👋</span>
    </h1>

    <p className="mt-8 max-w-md text-lg leading-snug text-white/80">
      Organize seus estudos, acompanhe suas tarefas e mantenha o foco com o timer, tudo em um só lugar.
    </p>
  </>
);

// Formulário de login. Depois de entrar, volta pra página protegida de onde veio (location.state.de).
export default function FormLogin() {
  const [dados, setDados] = useState({ login: '', password: '' });
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { entrar } = useAuth();

  // Atualiza o campo que mudou. O "name" do input é a chave dentro de "dados".
  function aoAlterar(e) {
    const { name, value } = e.target;
    setDados((atual) => ({ ...atual, [name]: value }));
  }

  async function enviar(e) {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      const resposta = await login(dados);
      entrar(resposta.token, resposta.user);
      navigate(location.state?.de ?? '/dashboard', { replace: true });
    } catch (err) {
      setErro(mensagemErro(err, 'Não foi possível entrar.'));
    } finally {
      setCarregando(false);
    }
  }

  return (
    <AuthLayout painel={PAINEL}>
      <form onSubmit={enviar} className="space-y-6">
        <CabecalhoAuth titulo="Entrar">
          <p className="text-sm text-slate-500">Acesse sua conta para continuar.</p>
          <p className="text-sm text-slate-500">
            Não tem uma conta?{' '}
            <Link to="/cadastro" className={linkAuth}>
              Crie uma agora
            </Link>
            , é grátis e leva menos de um minuto.
          </p>
        </CabecalhoAuth>

        {erro && (
          <p role="alert" className="text-sm text-aviso">
            {erro}
          </p>
        )}

        <CampoAuth
          id="login"
          rotulo="E-mail ou nome de usuário"
          name="login"
          value={dados.login}
          type="text"
          autoComplete="username"
          onChange={aoAlterar}
        />

        <CampoAuth
          id="password"
          rotulo="Senha"
          name="password"
          value={dados.password}
          type="password"
          autoComplete="current-password"
          onChange={aoAlterar}
        />

        <button className={botaoAuth} name="entrar" type="submit" disabled={carregando}>
          {carregando ? 'Entrando...' : 'Entrar'}
        </button>

        <BotaoGoogle>Entrar com o Google</BotaoGoogle>

        <BotaoVisitante className="w-full rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 underline underline-offset-2 transition hover:text-brand">
          Entrar sem conta (modo visitante)
        </BotaoVisitante>

        <p className="text-center text-sm text-slate-500">
          Esqueceu a senha?{' '}
          <Link
            to="/recuperar-senha"
            className="font-semibold text-slate-900 underline underline-offset-2 hover:text-brand"
          >
            Clique aqui
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
