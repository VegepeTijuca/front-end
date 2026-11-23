import { formatarContador } from './tempo';

// Relógio grande com o tempo que falta. O role="timer" e o aria-label servem pra leitor de tela.
export default function Contador({ ms }) {
  const texto = formatarContador(ms);

  return (
    <p
      role="timer"
      aria-label={`Tempo restante: ${texto}`}
      className="text-center text-5xl font-bold min-[400px]:text-6xl tabular-nums tracking-tight text-navy sm:text-7xl"
    >
      {texto}
    </p>
  );
}
