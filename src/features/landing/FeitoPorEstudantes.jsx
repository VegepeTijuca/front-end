import { Link } from 'react-router-dom';
import { FEITO_POR_ESTUDANTES } from '../../data/landing';

// Seção que apresenta a proposta do projeto e direciona para a página Sobre.
export default function FeitoPorEstudantes() {
  return (
    // Espaçamento vertical da seção; nas telas maiores, aumenta junto com o espaço horizontal.
    <section className="px-3 py-16 sm:px-5 sm:py-24">

      {/* Cartão centralizado e limitado a uma largura máxima, com fundo escuro e texto claro.
          "relative" serve de referência para as decorações; "overflow-hidden" mantém os brilhos
          dentro dos cantos arredondados. O padding também aumenta em telas maiores. */}
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:p-14">
        
        {/* Brilho decorativo no canto superior direito; não recebe cliques nem é lido por tecnologias assistivas. */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-accent/50 blur-3xl" />
        {/* Segundo brilho decorativo na parte inferior, com as mesmas restrições de interação e acessibilidade. */}
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />

        {/* Mantém o conteúdo acima das decorações e limita sua largura para facilitar a leitura. */}
        <div className="relative mx-auto max-w-3xl text-center">

          {/* Título da seção, definido junto aos outros textos em src/data/landing.js. */}
          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {FEITO_POR_ESTUDANTES.titulo}
          </h2>
          {/* Descrição com largura menor, margem superior e cor suavizada para criar hierarquia visual. */}
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            {FEITO_POR_ESTUDANTES.texto}
          </p>

          {/* Link interno para /sobre, estilizado como botão; a cor de fundo muda ao passar o mouse. */}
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
