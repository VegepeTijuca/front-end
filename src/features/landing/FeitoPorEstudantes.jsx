import { Link } from 'react-router-dom';
import { FEITO_POR_ESTUDANTES } from '../../data/landing';

// Seção de apresentação dos estudantes, com chamada para a página Sobre.
export default function FeitoPorEstudantes() {
  return (
    // Define o espaçamento externo da seção, que aumenta em telas maiores.
    <section className="px-3 py-16 sm:px-5 sm:py-24">
      {/* Cartão centralizado com fundo escuro e conteúdo claro. */}
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:p-14">
        {/* Formas desfocadas decoram o fundo; são ignoradas por leitores de tela. */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-accent/50 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />

        {/* Agrupa e centraliza o título, a descrição e o link. */}
        <div className="relative mx-auto max-w-3xl text-center">
          {/* Título carregado dos dados da landing page. */}
          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {FEITO_POR_ESTUDANTES.titulo}
          </h2>
          {/* Texto descritivo carregado dos mesmos dados. */}
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            {FEITO_POR_ESTUDANTES.texto}
          </p>
          {/* Leva o visitante à página Sobre; o texto do botão vem dos dados. */}
          
          <Link
            to="/sobre"
            className="mt-9 inline-flex rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-sky-50"
          >
            {FEITO_POR_ESTUDANTES.botao}
          </Link>
        </div>
      </div>
    </section>
  );
}
