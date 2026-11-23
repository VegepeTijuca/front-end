import { useSyncExternalStore } from 'react';
import useMediaQuery from './useMediaQuery';
import { assinarTema, gravarTema, lerTema } from '../services/tema';

// Tema do app. "preferencia" é o que a pessoa escolheu (claro, escuro ou auto);
// "escuro" é o que vale agora (no auto, depende do sistema).
export default function useTema() {
  const preferencia = useSyncExternalStore(assinarTema, lerTema);
  const sistemaEscuro = useMediaQuery('(prefers-color-scheme: dark)');
  const escuro = preferencia === 'escuro' || (preferencia === 'auto' && sistemaEscuro);
  return { preferencia, escuro, definir: gravarTema };
}
