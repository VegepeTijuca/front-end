// Descanso que já vem preenchido no formulário, em 'HH:mm'.
export const PAUSA_PADRAO = '00:05';

// Minutos -> 'HH:mm', que é o formato do <input type="time">. Ex.: 90 -> '01:30'.
export function minutosParaInput(minutos) {
  const hh = String(Math.floor(minutos / 60)).padStart(2, '0');
  const mm = String(minutos % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

// 'HH:mm' -> minutos. Ex.: '01:30' -> 90. Devolve NaN se o texto não for uma hora válida.
export function inputParaMinutos(hora) {
  if (!hora || !/^\d{2}:\d{2}$/.test(hora)) return Number.NaN;
  const [hh, mm] = hora.split(':').map(Number);
  return hh * 60 + mm;
}

// Milissegundos -> texto de relógio: 'MM:SS' (e 'H:MM:SS' só quando passa de 1h).
export function formatarContador(ms) {
  // arredonda pra cima: começa em 25:00 e só chega a 00:00 quando acaba
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = String(Math.floor((total % 3600) / 60)).padStart(2, '0');
  const s = String(total % 60).padStart(2, '0');
  return h > 0 ? `${h}:${m}:${s}` : `${m}:${s}`;
}
