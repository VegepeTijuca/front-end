// Botão redondo fixo no canto (o "+"). "icone" já vem pronto; "rotulo" vai pro leitor de tela e dica do mouse.
export default function BotaoFlutuante({ icone, rotulo, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={rotulo}
      title={rotulo}
      className="fixed bottom-6 right-6 z-30 grid h-16 w-16 place-items-center rounded-full bg-navy text-white shadow-xl shadow-navy/30 transition hover:scale-105 hover:bg-brand-dark active:scale-95 sm:bottom-8 sm:right-8"
    >
      {icone}
    </button>
  );
}
