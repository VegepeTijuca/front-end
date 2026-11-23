import CalendarioInterativo from '../features/calendario/Calendario';
import CabecalhoPagina from '../ui/CabecalhoPagina';

// Página /calendario: o calendário grande, com o painel de próximos eventos do lado.
export default function Calendario() {
  return (
    <main className="px-6 py-8 md:px-12">
      <CabecalhoPagina
        titulo="Calendário"
        descricao="Clique em um dia para criar um evento e arraste para mudar de data."
        ajuda="calendario"
      />

      <CalendarioInterativo expandido />
    </main>
  );
}
