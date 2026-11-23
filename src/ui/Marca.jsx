// Escreve a marca: clʌss.me, com o "ʌ" em negrito. Cor e tamanho vêm do texto em volta.
export default function Marca({ className = '' }) {
  return (
    <span className={className}>
      cl<span className="font-bold">ʌ</span>ss.me
    </span>
  );
}
