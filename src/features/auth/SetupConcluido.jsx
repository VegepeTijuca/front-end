import { Link } from 'react-router-dom';

// Última tela do setup, com o link pro painel.
export default function SetupConcluido() {
  return (
    <div className="animate-entra-direita text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand/10 text-3xl">🎉</span>
      <h2 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900">Tudo pronto!</h2>
      <p className="mt-3 text-slate-500">
        Suas respostas foram salvas. Agora é só começar a organizar seus estudos.
      </p>
      <Link
        to="/dashboard"
        className="mt-8 inline-block rounded-2xl bg-brand px-8 py-3.5 text-sm font-semibold text-white hover:bg-brand-dark"
      >
        Ir para o painel
      </Link>
    </div>
  );
}
