import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login, registrar } from '../../services/authService';
import useAuth from '../../hooks/useAuth';
import AuthLayout from './AuthLayout';
import CabecalhoAuth from './CabecalhoAuth';
import CampoAuth from './CampoAuth';
import BotaoGoogle from './BotaoGoogle';
import PassosCadastro from './PassosCadastro';
import { validarCadastro } from './validacao';
import { marcarSetupPendente } from '../../services/setupPendente';
import { botaoAuth, linkAuth } from '../../ui/classes';

// Texto do painel azul
const PAINEL = (
  <>
    <span className="inline-block rounded-full bg-white/20 px-5 py-2.5 text-sm font-medium backdrop-blur">
      Junte-se ao clʌss.me!
    </span>

    <h1 className="mt-6 max-w-md text-6xl font-extrabold leading-[1.1] tracking-tight">Comece sua jornada!</h1>

    <p className="mt-6 max-w-md text-lg leading-snug text-white/80">
      Siga estes passos simples para configurar sua conta.
    </p>

    <PassosCadastro atual={1} />
  </>
);

// Pega a mensagem de erro que a API devolveu no cadastro (ou usa um texto padrão).
function erroDoCadastro(err) {
  const erroApi = err.response?.data?.message ?? err.response?.data?.error;
  return typeof erroApi === 'string' ? erroApi : (erroApi?.message ?? 'Não foi possível criar a conta.');
}

// Formulário de cadastro. Validou, cria a conta, entra sozinho e vai pro setup.
export default function FormCadastro() {
  const [dados, setDados] = useState({ name: '', email: '', password: '' });
  const [confirmacaoSenha, setConfirmacaoSenha] = useState('');
  const [erros, setErros] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();
  const { entrar } = useAuth();

  // A confirmação de senha fica separada porque não é enviada pra API.
  function aoAlterar(e) {
    const { name, value } = e.target;

    if (name === 'confirmacaoSenha') setConfirmacaoSenha(value);
    else setDados((atual) => ({ ...atual, [name]: value }));
  }

  async function enviar(e) {
    e.preventDefault();

    // Só chama a API se estiver tudo certo
    const errosValidacao = validarCadastro(dados, confirmacaoSenha);
    setErros(errosValidacao);
    if (errosValidacao.length > 0) return;

    setCarregando(true);
    try {
      let sessao = await registrar(dados);

      // se a API não devolveu o token no cadastro, entra com o e-mail e a senha recém-criados
      if (!sessao?.token) {
        sessao = await login({ login: dados.email, password: dados.password });
      }

      // Conta nova sempre passa pelo setup. Marca ANTES de entrar, senão a RotaPublica
      // vê a pessoa logada e manda direto pro painel.
      marcarSetupPendente();
      entrar(sessao.token, sessao.user ? { ...sessao.user, setup_completed: false } : null);
      navigate('/setup-usuario', { replace: true });
    } catch (err) {
      setErros([erroDoCadastro(err)]);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <AuthLayout painel={PAINEL} larguraForm="max-w-md">
      <form onSubmit={enviar} noValidate className="space-y-6">
        <CabecalhoAuth titulo="Criar conta">
          <p className="text-sm text-slate-500">Preencha seus dados para se cadastrar.</p>
          <p className="text-sm text-slate-500">
            Já tem uma conta?{' '}
            <Link to="/login" className={linkAuth}>
              Entrar
            </Link>
          </p>
        </CabecalhoAuth>

        {erros.length > 0 && (
          <div className="space-y-2">
            {erros.map((erro) => (
              <p key={erro} role="alert" className="text-sm text-aviso">
                {erro}
              </p>
            ))}
          </div>
        )}

        <CampoAuth
          id="name"
          rotulo="Nome de usuário"
          name="name"
          value={dados.name}
          type="text"
          autoComplete="name"
          onChange={aoAlterar}
        />

        <CampoAuth
          id="email"
          rotulo="E-mail"
          name="email"
          value={dados.email}
          type="email"
          autoComplete="email"
          onChange={aoAlterar}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          <CampoAuth
            id="password"
            rotulo="Senha"
            name="password"
            value={dados.password}
            type="password"
            autoComplete="new-password"
            onChange={aoAlterar}
            minLength={6}
          />

          <CampoAuth
            id="confirmacaoSenha"
            rotulo="Confirme sua senha"
            name="confirmacaoSenha"
            value={confirmacaoSenha}
            type="password"
            autoComplete="new-password"
            onChange={aoAlterar}
          />
        </div>

        <button className={botaoAuth} name="criarConta" type="submit" disabled={carregando}>
          {carregando ? 'Criando conta...' : 'Criar conta'}
        </button>

        <BotaoGoogle>Cadastrar com o Google (em breve)</BotaoGoogle>
      </form>
    </AuthLayout>
  );
}
