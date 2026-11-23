import Marca from '../../ui/Marca';
import { fundoPainelAzul } from '../../ui/classes';

// Círculos decorativos do fundo do painel azul
function Circulos() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute -right-24 top-16 h-136 w-136 rounded-full border border-white/10" />
      <div className="absolute -right-40 top-28 h-160 w-160 rounded-full border border-white/10" />
      <div className="absolute -right-56 top-40 h-184 w-184 rounded-full border border-white/10" />
      <div className="absolute -right-72 top-52 h-208 w-208 rounded-full border border-white/10" />
      <div className="absolute -bottom-40 -left-32 h-112 w-md rounded-full bg-white/5" />
    </div>
  );
}

// Moldura do login e do cadastro: painel azul à esquerda (só no desktop) e o formulário à direita.
// "painel" é o conteúdo do painel azul; "larguraForm" é a largura máxima do formulário.
export default function AuthLayout({ painel, larguraForm = 'max-w-sm', children }) {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      {/* painel azul */}
      <div className={`relative hidden overflow-hidden ${fundoPainelAzul} p-10 text-white lg:flex lg:flex-col lg:justify-center lg:px-20 lg:py-12`}>
        <Circulos />
        <div className="relative">{painel}</div>

        <p className="absolute bottom-10 left-20 text-sm text-white/50">
          © {new Date().getFullYear()} <Marca />. Todos os direitos reservados.
        </p>
      </div>

      {/* lado do formulário */}
      <div className="relative z-10 flex flex-col px-6 py-10 sm:px-12 lg:px-20 lg:shadow-[-24px_0_60px_-34px_rgba(15,23,42,0.25)]">
        <Marca className="text-3xl font-extrabold tracking-tight text-brand" />

        <div className="flex flex-1 items-center py-10">
          <div className={`mx-auto w-full ${larguraForm}`}>{children}</div>
        </div>
      </div>
    </div>
  );
}
