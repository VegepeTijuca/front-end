import { Link } from 'react-router-dom';
import Destaque from '../../ui/Destaque';
import { RODAPE } from '../../data/landing';

// Chamada final pra criar conta (ou ir pro painel, se já está logado) e linha de direitos.
export default function Rodape({ autenticado }) {
  return (
    <footer className="p-3 sm:p-5">
      <div className="rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_130%,rgba(51,73,214,0.55),transparent_65%),radial-gradient(circle_at_90%_80%,rgba(56,189,248,0.35),transparent_40%),linear-gradient(#EEF1FF,#FFFFFF)] px-6 py-16 text-center sm:py-20">
        <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-[1.4] tracking-tight text-ink sm:text-5xl sm:leading-[1.35]">
          Pronto para estudar com <Destaque>clareza</Destaque>?
        </h2>
        <p className="mx-auto mt-5 max-w-md text-slate-600">{RODAPE.texto}</p>
        <Link
          to={autenticado ? '/dashboard' : '/cadastro'}
          className="mt-8 inline-flex rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition hover:bg-accent-dark"
        >
          {autenticado ? RODAPE.botaoLogado : RODAPE.botaoVisitante}
        </Link>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-4 py-8 text-center text-sm text-slate-500 sm:flex-row">
        <p>
          <span className="font-extrabold text-accent">class.me</span> · © 2026 Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
