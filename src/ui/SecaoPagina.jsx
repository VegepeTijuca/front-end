// Seção das páginas públicas: espaçamento padrão e coluna centralizada.
// "id" é a âncora do menu (#id); "largura" é a coluna central (padrão max-w-6xl).
export default function SecaoPagina({ id, className = '', largura = 'max-w-6xl', children }) {
  return (
    <section id={id} className={`scroll-mt-6 px-4 py-20 sm:px-8 sm:py-28 ${className}`}>
      <div className={`mx-auto ${largura}`}>{children}</div>
    </section>
  );
}
