import { BookOpen, Calendar, House, Info } from 'lucide-react';

// Itens do menu lateral. "Icone" vem do lucide-react e "dica" aparece ao passar o mouse.

// Telas do app.
export const ITENS_PRINCIPAIS = [
  {
    label: 'Visão Geral',
    Icone: House,
    to: '/dashboard',
    dica: 'Resumo do dia, calendário, temporizador e tarefas',
  },
  {
    label: 'Calendário',
    Icone: Calendar,
    to: '/calendario',
    dica: 'Visualização completa do calendário',
  },
  {
    label: 'Disciplinas',
    Icone: BookOpen,
    to: '/disciplinas',
    dica: 'Disciplinas e conteúdos de estudo',
  },
];

// Páginas sobre o produto.
export const ITENS_DO_SITE = [
  {
    label: 'Sobre',
    Icone: Info,
    to: '/sobre',
    dica: 'Conheça o CLɅSS.ME',
  },
];
