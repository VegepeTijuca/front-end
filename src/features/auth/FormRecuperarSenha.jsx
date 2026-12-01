import { useState } from 'react';
import { Link } from 'react-router-dom';
import { recuperarSenha } from '../../services/authService';
import { mensagemErro } from '../../services/api';
import AuthLayout from './AuthLayout';
import CabecalhoAuth from './CabecalhoAuth';
import CampoAuth from './CampoAuth';
import { botaoAuth, linkAuth } from '../../ui/classes';

// Texto do painel azul
const PAINEL = (
  <>
    <h1 className="mt-10 max-w-md text-6xl font-extrabold leading-[1.1] tracking-tight">
      Sem problema, a gente te ajuda!<span aria-hidden="true">🔑</span>
    </h1>

    <p className="mt-8 max-w-md text-lg leading-snug text-white/80">
      Informe seu e-mail e enviamos um link pra você criar uma senha nova.
    </p>
  </>
);

// Formulário de "esqueci a senha": pede o e-mail e avisa que o link foi enviado.
export default function FormRecuperarSenha() {
  const [email, setEmail] = useState('');
  const [erro, setErro] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [carregando, setCarregando] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      await recuperarSenha(email.trim());
      setEnviado(true); // troca o formulário pela mensagem de sucesso
    } catch (err) {
      setErro(mensagemErro(err, 'Não foi possível enviar o e-mail.'));
    } finally {
      setCarregando(false);
    }
  }

  // Tela de sucesso. A mensagem não diz se o e-mail existe, pra não expor quem tem conta.
  if (enviado) {
    return (
      <AuthLayout painel={PAINEL}>
        <div className="space-y-6">
          <CabecalhoAuth titulo="Confira seu e-mail">
            <p className="text-sm text-slate-500">
              Se <strong>{email}</strong> tiver uma conta, o link de recuperação já está a caminho. Dá uma olhada
              no spam também.
            </p>
          </CabecalhoAuth>

          <Link to="/login" className={`${botaoAuth} block text-center`}>
            Voltar para o login
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout painel={PAINEL}>
      <form onSubmit={enviar} className="space-y-6">
        <CabecalhoAuth titulo="Recuperar senha">
          <p className="text-sm text-slate-500">
            Lembrou?{' '}
            <Link to="/login" className={linkAuth}>
              Voltar para o login
            </Link>
          </p>
        </CabecalhoAuth>

        {erro && (
          <p role="alert" className="text-sm text-aviso">
            {erro}
          </p>
        )}

        <CampoAuth
          id="email"
          rotulo="E-mail"
          name="email"
          value={email}
          type="email"
          autoComplete="email"
          required
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className={botaoAuth} type="submit" disabled={carregando}>
          {carregando ? 'Enviando...' : 'Enviar link'}
        </button>
      </form>
    </AuthLayout>
  );
}
