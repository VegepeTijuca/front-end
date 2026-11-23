import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, SlidersHorizontal } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import { lerPreferencias } from '../services/usuarioService';
import { perguntas } from '../data/perguntas';
import { botaoContorno } from '../ui/classes';
import Avatar from '../ui/Avatar';
import AbaPagina from '../ui/AbaPagina';
import PainelPagina from '../ui/PainelPagina';
import { nomeDe } from '../utils/usuario';

// Página /perfil: dados da conta e preferências de estudo. Visitante não tem conta e volta pro painel.

// Âncoras válidas. A primeira abre quando a URL não tem #, ou tem um que não existe.
const IDS = ['preferencias', 'sessao'];

// Resposta de uma pergunta em texto (em "Outro", mostra o que a pessoa escreveu).
function respostaDe(pergunta, prefs) {
  const valor = prefs[pergunta.id];
  if (!valor) return null;
  return valor === 'Outro' && prefs.areaOutro ? `Outro: ${prefs.areaOutro}` : valor;
}

// Lista as respostas do questionário inicial, com botão pra refazer.
function Preferencias() {
  const [prefs, setPrefs] = useState(null); // null = carregando
  const [erro, setErro] = useState('');

  useEffect(() => {
    let cancelado = false;
    lerPreferencias()
      .then((dados) => !cancelado && setPrefs(dados))
      .catch(() => {
        if (!cancelado) setErro('Não foi possível carregar suas preferências.');
      });
    return () => {
      cancelado = true;
    };
  }, []);

  if (erro) {
    return (
      <p role="alert" className="text-sm text-aviso">
        {erro}
      </p>
    );
  }
  if (!prefs) return <p className="text-sm text-slate-500">Carregando...</p>;

  const respondidas = perguntas.filter((p) => respostaDe(p, prefs));

  return (
    <div>
      {respondidas.length === 0 ? (
        <p className="text-sm text-slate-600">Você ainda não respondeu o questionário inicial.</p>
      ) : (
        <dl className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200">
          {respondidas.map((p) => (
            <div key={p.id} className="grid gap-1 px-5 py-3 sm:grid-cols-[1fr_auto] sm:gap-6">
              <dt className="text-sm text-slate-500">{p.titulo}</dt>
              <dd className="text-sm font-semibold text-slate-800">{respostaDe(p, prefs)}</dd>
            </div>
          ))}
        </dl>
      )}
      <Link to="/setup-usuario" className={`${botaoContorno} mt-5 inline-block`}>
        {respondidas.length === 0 ? 'Responder agora' : 'Refazer questionário'}
      </Link>
    </div>
  );
}

// Menu à esquerda e uma seção por vez à direita, como em Configurações.
// A seção aberta vem do # da URL (por exemplo, /perfil#sessao).
export default function Perfil() {
  const { user, visitante, sair } = useAuth();
  const navigate = useNavigate();
  const { hash } = useLocation();

  if (visitante) return <Navigate to="/dashboard" replace />;

  const nome = nomeDe(user);
  const pedido = hash.slice(1);
  const ativa = IDS.includes(pedido) ? pedido : IDS[0];

  function sairDaConta() {
    sair();
    navigate('/login', { replace: true });
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-8 md:px-12">
      <header className="flex items-center gap-5">
        <Avatar user={user} tamanho="h-16 w-16 text-2xl" />
        <div className="min-w-0">
          <h1 className="truncate text-4xl font-bold text-navy">{nome}</h1>
          <p className="truncate text-slate-500">{user?.email ?? '—'}</p>
        </div>
      </header>

      <div className="mt-8 grid animate-fade-up gap-6 md:grid-cols-[14rem_1fr] md:gap-10">
        <nav
          aria-label="Seções do perfil"
          className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 md:sticky md:top-8 md:mx-0 md:flex-col md:self-start md:overflow-visible md:px-0 md:pb-0"
        >
          <AbaPagina id="preferencias" Icone={SlidersHorizontal} ativa={ativa === 'preferencias'}>
            Preferências de estudo
          </AbaPagina>
          <AbaPagina id="sessao" Icone={LogOut} ativa={ativa === 'sessao'}>
            Sessão
          </AbaPagina>
        </nav>

        <div className="min-w-0">
          <PainelPagina
            id="preferencias"
            ativa={ativa === 'preferencias'}
            titulo="Preferências de estudo"
            texto="O que você respondeu ao criar a conta."
          >
            <Preferencias />
          </PainelPagina>

          <PainelPagina
            id="sessao"
            ativa={ativa === 'sessao'}
            titulo="Sessão"
            texto="Encerre o acesso neste navegador."
          >
            <button type="button" onClick={sairDaConta} className={botaoContorno}>
              Sair da conta
            </button>
          </PainelPagina>
        </div>
      </div>
    </main>
  );
}
