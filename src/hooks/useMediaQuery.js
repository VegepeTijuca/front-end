import { useCallback, useSyncExternalStore } from 'react';

// Consultas usadas em mais de um lugar
export const DESKTOP_QUERY = '(min-width: 1024px)';
export const MOBILE_QUERY = '(max-width: 639px)';

// true enquanto a consulta casa (ex.: tela maior que 1024px) e muda sozinho quando a tela muda.
// useSyncExternalStore lê algo de fora do React (o tamanho da janela): recebe
// como assinar as mudanças e como ler o valor de agora.
export default function useMediaQuery(consulta) {
  // avisa o React quando passa a casar ou deixa de casar
  const assinar = useCallback(
    (aoMudar) => {
      const mq = window.matchMedia(consulta);
      mq.addEventListener('change', aoMudar);
      return () => mq.removeEventListener('change', aoMudar);
    },
    [consulta]
  );

  return useSyncExternalStore(assinar, () => window.matchMedia(consulta).matches);
}
