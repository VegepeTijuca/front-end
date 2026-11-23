import api from './api';
import { dataISO, horaDe } from '../utils/datas';

// O app usa hora local ('AAAA-MM-DD' ou 'AAAA-MM-DDTHH:mm'); o backend recebe em UTC.
// Aqui volta de UTC pra local.
function paraLocal(start, allDay) {
  if (typeof start !== 'string') return start;
  if (allDay) return start.slice(0, 10);

  // já está em hora local, não precisa converter
  if (/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(start)) return start;

  const d = new Date(start);
  if (Number.isNaN(d.getTime())) return start;
  return `${dataISO(d)}T${horaDe(d)}`;
}

// Evento do backend -> formato do app
function deApi(ev) {
  const allDay = Boolean(ev.allDay);
  return {
    id: ev.id ?? ev._id,
    title: ev.title,
    start: paraLocal(ev.start, allDay),
    allDay,
  };
}

// Evento do app -> formato do backend (com hora, vira UTC)
function paraApi({ title, start, allDay }) {
  return {
    title,
    start: allDay ? start : new Date(start).toISOString(),
    allDay,
  };
}

export async function listarEventos() {
  const { data } = await api.get('/eventos');
  return data.map(deApi);
}

export async function criarEvento(evento) {
  const { data } = await api.post('/eventos', paraApi(evento));
  return deApi(data);
}

export async function atualizarEvento(id, evento) {
  const { data } = await api.put(`/eventos/${id}`, paraApi(evento));
  return deApi(data);
}

export async function removerEvento(id) {
  await api.delete(`/eventos/${id}`);
}
