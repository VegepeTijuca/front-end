import { useState } from 'react';
import { Link } from 'react-router-dom';
import { adicionarPacote } from '../../services/presetService';
import { CATEGORIAS_PACOTES, PACOTES_MATERIAS, totaisDoPacote } from '../../data/presets';
import { botaoContorno } from '../../ui/classes';

// Frase do resultado: "3 disciplinas adicionadas." ou "Você já tinha todas."
function textoDoResultado(n) {
  if (n <= 0) return 'Você já tinha todas.';
  return `${n} disciplina${n > 1 ? 's' : ''} adicionada${n > 1 ? 's' : ''}.`;
}

// Kits de matérias, agrupados por categoria: cada kit adiciona suas disciplinas de uma vez.
export default function PacotesMaterias() {
  const [feitos, setFeitos] = useState({}); // chave do pacote -> quantas disciplinas criou
  const [ocupado, setOcupado] = useState(''); // chave do pacote que está sendo adicionado agora
  const [abertos, setAbertos] = useState({}); // chave do pacote -> true se a lista de conteúdos está aberta
  const [erro, setErro] = useState('');

  // cria as disciplinas do pacote (as que já existem são puladas)
  async function adicionar(pacote) {
    setOcupado(pacote.chave);
    setErro('');
    try {
      const n = await adicionarPacote(pacote);
      setFeitos((f) => ({ ...f, [pacote.chave]: n }));
    } catch {
      setErro('Não foi possível adicionar. Algumas disciplinas podem ter sido criadas.');
    } finally {
      setOcupado('');
    }
  }

  function renderKit(p) {
    const feito = feitos[p.chave]; // undefined = ainda não adicionou
    const aberto = abertos[p.chave];
    const { disciplinas, conteudos } = totaisDoPacote(p);
    return (
      <li key={p.chave} className="p-5">
        <div className="flex flex-wrap items-start gap-x-4 gap-y-2">
          <div className="min-w-0 flex-1">
            <h4 className="font-semibold text-slate-800">{p.nome}</h4>
            <p className="mt-0.5 text-sm text-slate-500">{p.descricao}</p>
            <p className="mt-1 text-xs font-semibold text-brand">
              {disciplinas} disciplinas · {conteudos} conteúdos
            </p>
            <p className="mt-2 text-sm text-slate-700">{p.materias.map((m) => m.nome).join(', ')}.</p>
            <button
              type="button"
              onClick={() => setAbertos((a) => ({ ...a, [p.chave]: !a[p.chave] }))}
              aria-expanded={Boolean(aberto)}
              className="mt-2 text-sm font-semibold text-brand hover:underline"
            >
              {aberto ? 'Esconder conteúdos' : 'Ver conteúdos'}
            </button>
          </div>

          {feito === undefined ? (
            <button
              type="button"
              disabled={ocupado === p.chave}
              onClick={() => adicionar(p)}
              className={botaoContorno}
            >
              {ocupado === p.chave ? 'Adicionando...' : 'Adicionar às disciplinas'}
            </button>
          ) : (
            <p className="animate-pop text-sm font-semibold text-tj-green">
              {textoDoResultado(feito)}{' '}
              <Link to="/disciplinas" className="text-brand underline">
                Ver
              </Link>
            </p>
          )}
        </div>

        {/* abre deslizando: a linha vai de 0fr a 1fr */}
        <div
          className={`grid transition-all duration-300 ease-out ${
            aberto ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {p.materias.map((m) => (
                <li key={m.nome} className="text-sm">
                  <p className="font-semibold text-slate-800">{m.nome}</p>
                  <p className="text-slate-500">{m.conteudos.join(' · ')}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </li>
    );
  }

  return (
    <div className="space-y-6">
      {CATEGORIAS_PACOTES.map((categoria) => {
        const kits = PACOTES_MATERIAS.filter((p) => p.categoria === categoria);
        if (kits.length === 0) return null;
        return (
          <section key={categoria}>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">{categoria}</h3>
            <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200">
              {kits.map(renderKit)}
            </ul>
          </section>
        );
      })}
      <p className="text-xs text-slate-500">
        Disciplinas com o mesmo nome de uma que você já tem são puladas.
      </p>
      {erro && (
        <p role="alert" className="mt-2 text-sm text-aviso">
          {erro}
        </p>
      )}
    </div>
  );
}
