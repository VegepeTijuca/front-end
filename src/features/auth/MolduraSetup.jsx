import Marca from '../../ui/Marca';
import PassosCadastro from './PassosCadastro';
import { fundoPainelAzul } from '../../ui/classes';

// Moldura do setup (passo 2 do cadastro): cartão arredondado com o painel azul na esquerda.
export default function MolduraSetup({ children }) {
  return (
    <div className="min-h-screen bg-page p-3 font-['Nunito',sans-serif] sm:p-5">
      <div className="mx-auto grid min-h-[calc(100vh-1.5rem)] max-w-7xl overflow-hidden rounded-4xl bg-white shadow-xl shadow-slate-900/10 sm:min-h-[calc(100vh-2.5rem)] lg:grid-cols-2 lg:p-3">
        <div className={`relative hidden flex-col justify-between overflow-hidden rounded-[1.75rem] ${fundoPainelAzul} p-10 text-white lg:flex`}>
          <Marca className="text-3xl font-extrabold tracking-tight" />

          <div>
            <span className="inline-block rounded-full bg-white/20 px-5 py-2.5 text-sm font-medium backdrop-blur">
              Quase lá!
            </span>
            <h1 className="mt-5 text-5xl font-medium leading-tight tracking-tight xl:text-6xl">
              Vamos personalizar seus estudos
            </h1>
            <p className="mt-3 text-lg text-white/80">Leva menos de um minuto e você pode mudar tudo depois.</p>

            <PassosCadastro atual={2} />
          </div>
        </div>

        <div className="flex flex-col px-6 py-10 sm:px-12 lg:px-14">
          <Marca className="text-3xl font-semibold tracking-tight text-brand lg:hidden" />
          <div className="flex flex-1 items-center py-8">
            <div className="mx-auto w-full max-w-lg animate-fade-up">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
