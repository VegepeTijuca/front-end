import { BookOpen } from 'lucide-react';

// Tela de "nenhuma disciplina ainda": círculo com ícone e estrelinhas coloridas.
export default function EstadoVazioDisciplinas() {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <div className="relative">
        <span className="grid h-32 w-32 place-items-center rounded-full bg-brand/10 text-brand">
          <BookOpen className="h-14 w-14" strokeWidth={1.5} />
        </span>
        {/* ✦ = estrelinhas decorativas */}
        <span aria-hidden="true" className="absolute -right-3 top-2 text-4xl text-tj-orange">✦</span>
        <span aria-hidden="true" className="absolute -right-8 -top-3 text-xl text-tj-yellow">✦</span>
      </div>
      <p className="mt-8 text-2xl font-extrabold text-navy">Nenhuma disciplina ainda</p>
      <p className="mt-2 max-w-sm text-sm text-slate-500">
        Toque no botão + para criar a primeira. Depois, adicione os conteúdos dentro dela.
      </p>
    </div>
  );
}
