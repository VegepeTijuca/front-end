import { FAIXAS, faixaDaData } from './faixas';

// O texto do evento quebra em linhas em vez de cortar com "..." (o "!" vence o CSS do tema).
export const QUEBRA_TEXTO = 'whitespace-normal! break-words! text-left leading-snug';

// Classes de cada evento: cantos arredondados e realce no hover e no foco. Fica fora do componente pra ser sempre a mesma função.
export function classeDoEvento() {
  return 'rounded-md transition duration-150 hover:brightness-95 focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-1';
}

// Desenha o evento por dentro: ícone da faixa, horário e título. O texto inteiro vai no title (dica ao passar o mouse).
export function renderEvento({ event, timeText }) {
  const dica = timeText ? `${timeText} - ${event.title}` : `${event.title} (dia todo)`;
  const { texto, Icone } = FAIXAS[faixaDaData(event.start)];

  return (
    <span title={dica} className={`flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0 ${QUEBRA_TEXTO}`}>
      <Icone className="h-3.5 w-3.5 shrink-0 self-center" />
      {/* sr-only: texto só pra leitor de tela, já que o ícone sozinho não diz nada */}
      <span className="sr-only">{texto}: </span>
      {timeText && <span className="shrink-0 text-[0.85em] font-bold tabular-nums opacity-90">{timeText}</span>}
      <span className="min-w-0 font-semibold">{event.title}</span>
    </span>
  );
}
