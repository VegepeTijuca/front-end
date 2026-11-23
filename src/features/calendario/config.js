import themePlugin from '@fullcalendar/react/themes/monarch';
import dayGridPlugin from '@fullcalendar/react/daygrid';
import timeGridPlugin from '@fullcalendar/react/timegrid';
import listPlugin from '@fullcalendar/react/list';
import interactionPlugin from '@fullcalendar/react/interaction';
import ptBrLocale from '@fullcalendar/react/locales/pt-br';

// Plugins do FullCalendar: tema, grade do mês, grade de horas, lista e clique/arrastar
export const PLUGINS = [themePlugin, dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin];
export const LOCALE = ptBrLocale;

// Visões disponíveis na barra. "desktopOnly" esconde no celular (a semana fica apertada).
export const VIEWS = [
  { type: 'dayGridMonth', label: 'Mês' },
  { type: 'timeGridWeek', label: 'Semana', desktopOnly: true },
  { type: 'timeGridDay', label: 'Dia' },
  { type: 'listWeek', label: 'Lista' },
];

// horas no formato 24h (14:30) em todo o calendário
export const FORMATO_HORA = { hour: '2-digit', minute: '2-digit', hour12: false };

// Todos os eventos têm a mesma cor; o que muda é o ícone de cada faixa de data.
export const COR_EVENTO = '#004A8F';
export const COR_EVENTO_ESCURO = '#2F7DD1'; // mais clara, pra aparecer no fundo escuro

// Altura do calendário expandido: a tela menos o topo, mínimo de 560px
export const alturaExpandida = () => Math.max(560, window.innerHeight - 230);
