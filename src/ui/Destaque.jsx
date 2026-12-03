// Pílula azul em degradê pra destacar uma palavra dentro de um título.
// box-decoration-clone: se o texto quebrar de linha, cada pedaço mantém o fundo e os cantos.
export default function Destaque({ children }) {
  return (
    <span className="box-decoration-clone rounded-2xl bg-linear-to-b from-accent-light to-accent px-3 py-1 text-white shadow-lg shadow-accent/30 sm:px-5">
      {children}
    </span>
  );
}
