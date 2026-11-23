// Caixa laranja de erro/aviso. Não mostra nada se não tiver mensagem.
export default function Alerta({ children, className = '' }) {
  if (!children) return null;
  return (
    <p role="alert" className={`rounded-xl bg-tj-orange/10 px-4 py-3 text-sm text-aviso ${className}`}>
      {children}
    </p>
  );
}
