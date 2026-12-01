import Destaque from '../../ui/Destaque';

// Topo da página Sobre: banner azul em degradê, título e a frase de abertura.
export default function HeroSobre() {
  return (
    <section className="p-3 sm:p-5">
      {/* 4 fundos empilhados: brilhos e uma base de azul claro a branco */}
      <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_0%,rgba(91,141,255,0.55),transparent_65%),radial-gradient(circle_at_0%_35%,rgba(51,73,214,0.25),transparent_45%),radial-gradient(circle_at_100%_35%,rgba(56,189,248,0.28),transparent_45%),linear-gradient(#cfdcff_0%,#e9f0ff_38%,#ffffff_80%)] px-4 pt-5 escuro:bg-[radial-gradient(ellipse_at_50%_0%,rgba(88,112,242,0.35),transparent_65%),radial-gradient(circle_at_0%_35%,rgba(51,73,214,0.22),transparent_45%),radial-gradient(circle_at_100%_35%,rgba(56,189,248,0.14),transparent_45%),linear-gradient(#18244a_0%,#101a33_45%,#131c2e_85%)] sm:px-8">
        <div className="mx-auto mt-14 max-w-3xl pb-16 text-center sm:mt-20 sm:pb-20">
          <h1 className="text-4xl font-bold leading-[1.45] tracking-tight text-ink sm:text-6xl sm:leading-[1.3] lg:text-7xl">
            O planejador de estudos pensado <Destaque>por quem vive a rotina de um estudante.</Destaque>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            O Cl<span className="font-extralight">ʌ</span>ss.me. nasceu para resolver o maior desafio de quem
            estuda: tirar o peso da desorganização e transformar o caos de prazos, matérias e tarefas em um
            caminho claro e descomplicado.
          </p>

          <a
            href="#historia"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-linear-to-b from-accent-light to-accent px-8 py-4 text-base font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_12px_30px_rgba(51,73,214,0.45)] ring-1 ring-accent/40 transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Conheça nossa história
          </a>
        </div>
      </div>
    </section>
  );
}
