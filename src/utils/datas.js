// Datas sempre no fuso local (toISOString usa UTC e pode errar o dia)

// 5 -> '05'
export const pad = (n) => String(n).padStart(2, '0');

// Date -> 'AAAA-MM-DD'
export function dataISO(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// Hoje em 'AAAA-MM-DD'
export const hojeISO = () => dataISO(new Date());

// Date -> 'HH:mm'
export const horaDe = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

// Mesma data à meia-noite, pra comparar só o dia
export const inicioDoDia = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

// Dias até hoje (negativo = passado, 0 = hoje, 1 = amanhã)
export function diasAteHoje(data) {
  return Math.round((inicioDoDia(data) - inicioDoDia(new Date())) / 86400000);
}

// 'AAAA-MM-DD' (ou 'AAAA-MM-DDTHH:mm') -> { date, time }
export function separarDataHora(str) {
  return { date: str.slice(0, 10), time: str.length > 10 ? str.slice(11, 16) : '' };
}

// 'AAAA-MM-DD' ou 'AAAA-MM-DDTHH:mm' -> Date no horário local
export function paraData(str) {
  const [ano, mes, dia] = str.slice(0, 10).split('-').map(Number);
  const [hora, minuto] = str.length > 10 ? str.slice(11, 16).split(':').map(Number) : [0, 0];
  return new Date(ano, mes - 1, dia, hora, minuto);
}

// "Hoje", "Amanhã" ou "sex., 14 de nov."
export function rotuloDoDia(data) {
  const dias = diasAteHoje(data);
  if (dias === 0) return 'Hoje';
  if (dias === 1) return 'Amanhã';
  return data.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' });
}
