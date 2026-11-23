import { useRef } from 'react';

// Mostra/esconde com a altura animada: a grade vai de 0fr a 1fr e o CSS anima essa mudança.
export default function Colapsavel({ aberto, children, className = '' }) {
  // guarda o último conteúdo pra ele não sumir durante a animação de fechar
  const ultimo = useRef(children);
  if (aberto) ultimo.current = children;

  return (
    <div
      aria-hidden={!aberto}
      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
        aberto ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
      } ${className}`}
    >
      {/* overflow-hidden corta o conteúdo enquanto a altura encolhe */}
      <div className="overflow-hidden">{aberto ? children : ultimo.current}</div>
    </div>
  );
}
