import { useEffect, useState } from 'react';
import { alturaExpandida } from './config';

// Altura do calendário na página expandida. Recalcula quando a janela muda de tamanho.
export default function useAlturaCalendario(expandido) {
  const [altura, setAltura] = useState(alturaExpandida); // a função roda só na primeira vez

  useEffect(() => {
    if (!expandido) return; // na versão pequena a altura é automática
    const aoRedimensionar = () => setAltura(alturaExpandida());
    window.addEventListener('resize', aoRedimensionar);
    // tira o ouvinte ao sair da tela
    return () => window.removeEventListener('resize', aoRedimensionar);
  }, [expandido]);

  return altura;
}
