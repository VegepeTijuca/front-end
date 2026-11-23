import { Bell, Calendar, CircleCheck, Clock } from 'lucide-react';
import { diasAteHoje } from '../../utils/datas';

// Faixas de data: cada uma tem um ícone e um texto (os eventos têm todos a mesma cor).
export const FAIXAS = {
  hoje: { texto: 'Hoje', Icone: Bell },
  proximo: { texto: 'Próximos 7 dias', Icone: Clock },
  adiante: { texto: 'Mais adiante', Icone: Calendar },
  passado: { texto: 'Já passou', Icone: CircleCheck },
};

// Diz em qual faixa uma data cai: devolve a chave de FAIXAS ('hoje', 'proximo'...)
export function faixaDaData(data) {
  const dias = diasAteHoje(data);
  if (dias < 0) return 'passado';
  if (dias === 0) return 'hoje';
  if (dias <= 7) return 'proximo';
  return 'adiante';
}
