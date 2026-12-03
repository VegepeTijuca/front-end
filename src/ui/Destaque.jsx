// Pílula azul em degradê pra destacar uma palavra dentro de um título.
export default function Destaque({ children }) {
  return (
    <span className="box-decoration-clone rounded-2xl bg-linear-to-b from-accent-light to-accent px-3 py-1 text-white shadow-lg shadow-accent/30 sm:px-5">
      {children}
    </span>
  );
}

// box-decoration-clone: se o texto quebrar de linha, cada pedaço mantém o fundo e os cantos.

/*
 * classes do destaque:
 * - rounded-2xl: arredonda os cantos.
 * - bg-linear-to-b: cria um degradê de cima para baixo.
 * - from-accent-light / to-accent: definem as cores inicial e final do degradê.
 * - px-3 / py-1: definem o espaçamento interno horizontal e vertical.
 * - text-white: deixa o texto branco.
 * - shadow-lg shadow-accent/30: adicionam uma sombra grande na cor de destaque, com 30% de opacidade.
 * - sm:px-5: aumenta o espaçamento horizontal em telas maiores.
 */
