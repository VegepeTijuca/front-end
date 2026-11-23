import { useEffect } from 'react';

// Gaveta do menu no celular: Esc fecha e a página de trás não rola. No desktop não faz nada.
export default function useGavetaMobile({ aberto, desktop, onFechar }) {
  useEffect(() => {
    if (!aberto || desktop) return undefined;

    const fecharComEscape = (evento) => {
      if (evento.key === 'Escape') onFechar();
    };

    window.addEventListener('keydown', fecharComEscape);
    return () => window.removeEventListener('keydown', fecharComEscape); // senão acumula ouvinte
  }, [aberto, desktop, onFechar]);

  useEffect(() => {
    if (!aberto || desktop) return undefined;

    // trava a rolagem e devolve como estava quando fechar
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, [aberto, desktop]);
}
