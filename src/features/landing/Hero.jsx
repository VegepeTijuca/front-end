import { Link } from 'react-router-dom';
import BarraNavegacao from './BarraNavegacao';
import PreviaDashboard from './PreviaDashboard';
import Destaque from '../../ui/Destaque';
import { HERO } from '../../data/landing';

// Pequena etiqueta decorativa usada ao redor do título principal.
function Etiqueta({ children, className = '' }) {
  return (
    // Fica posicionada em relação ao bloco pai, aparece só em telas extra grandes e aceita className para definir sua posição específica em cada uso. */}
    <span
      className={`absolute hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white shadow-xl shadow-ink/25 xl:inline-flex ${className}`}
    >
      {/* Ponto azul decorativo, ocultado de leitores de tela. */}
      <span className="h-2 w-2 rounded-full bg-sky-400" aria-hidden="true" />
      {/* children permite definir o texto da etiqueta no local em que ela é usada. */}
      {children}
    </span>
  );
}

// Seção inicial da landing page: navegação, apresentação do produto e acesso principal.
export default function Hero({ autenticado }) {
  return (
    // O id permite que links da página direcionem diretamente para o início.
    <section id="inicio" className="w-full">
      {/* Fundo composto por degradês: base clara, brilhos azuis e transição para branco no rodapé.
          overflow-hidden impede que os efeitos de fundo criem rolagem horizontal. */}
      <div className="relative overflow-hidden bg-[linear-gradient(to_bottom,transparent_72%,#fff_100%),radial-gradient(ellipse_at_50%_115%,#3349D6_0%,rgba(51,73,214,0.4)_24%,transparent_54%),radial-gradient(circle_at_90%_70%,rgba(56,189,248,0.32),transparent_34%),radial-gradient(circle_at_8%_72%,rgba(51,73,214,0.22),transparent_36%),linear-gradient(#EEF1FF,#FFFFFF_55%)] px-4 pt-5 sm:px-8">
        {/* Barra de navegação recebe o estado de autenticação para ajustar seus links. */}
        <BarraNavegacao autenticado={autenticado} />

        {/* Conteúdo textual centralizado, com largura máxima e mais espaço no topo em telas maiores. */}
        <div className="relative mx-auto mt-14 max-w-4xl text-center sm:mt-20">
          {/* Selo com uma indicação visual e o texto configurado nos dados da landing page. */}
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-accent shadow-sm">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {HERO.selo}
          </span>

          {/* Mensagem principal; Destaque dá estilo especial à frase final. */}
          <h1 className="mt-6 text-4xl font-bold leading-[1.4] tracking-tight text-ink min-[400px]:text-5xl sm:text-6xl sm:leading-[1.25] lg:text-7xl">
            Estude com clareza. Alcance seus objetivos <Destaque>sem sobrecarga</Destaque>
          </h1>

          {/* Etiquetas opcionais, exibidas apenas em telas extra grandes. */}
          <Etiqueta className="-left-24 top-44">{HERO.badges[0]}</Etiqueta>
          <Etiqueta className="-right-24 top-72">{HERO.badges[1]}</Etiqueta>

          {/* Texto de apoio que explica a proposta do produto. */}
          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            O Cl<span className="font-bold">ʌ</span>ss.me é o planejador de estudos inteligente que organiza sua
            rotina, acompanha seu progresso e transforma o seu tempo em aprovação.
          </p>

          {/* Botão principal: usuários conectados vão ao painel; visitantes seguem para o cadastro.
              O rótulo também muda conforme o estado de autenticação. */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to={autenticado ? '/dashboard' : '/cadastro'}
              className="w-full rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition hover:bg-accent-dark hover:shadow-xl sm:w-auto"
            >
              {autenticado ? HERO.botaoLogado : HERO.botaoVisitante}
            </Link>
          </div>
        </div>

        {/* Prévia visual do painel, centralizada abaixo do conteúdo principal. */}
        <div className="relative mx-auto mt-14 max-w-4xl">
          <PreviaDashboard />
        </div>
      </div>
    </section>
  );
}
