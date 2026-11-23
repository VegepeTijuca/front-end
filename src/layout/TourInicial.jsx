import { useState } from 'react';
import Modal from '../ui/Modal';
import { botaoDiscreto, botaoPrimario } from '../ui/classes';
import {
  Calendar, BookOpen, House, Clock, LogOut, Settings, SquareCheckBig, User,
} from 'lucide-react';

// Linha da lista do tour: ícone e texto.
function Ponto({ icone: Icone, children }) {
  return (
    <li className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5 text-sm text-slate-700">
      <Icone className="h-5 w-5 shrink-0 text-brand" />
      {children}
    </li>
  );
}

// Passos do tour. Pra mudar um texto, edita aqui.
const PASSOS = [
  {
    titulo: 'Bem-vindo ao clʌss.me',
    conteudo: (
      <>
        <p className="text-slate-600">Um jeito rápido de ver o que o app tem. Leva menos de um minuto.</p>
        <ul className="mt-4 space-y-2">
          <Ponto icone={Calendar}>Calendário para provas, entregas e revisões</Ponto>
          <Ponto icone={Clock}>Timer para focar até a hora que você escolher</Ponto>
          <Ponto icone={SquareCheckBig}>Tarefas para o que precisa ser feito</Ponto>
          <Ponto icone={BookOpen}>Disciplinas com os conteúdos de cada matéria</Ponto>
        </ul>
      </>
    ),
  },
  {
    titulo: 'Menu lateral',
    conteudo: (
      <>
        <p className="text-slate-600">
          Para trocar de tela, use o menu à esquerda. No celular, abra pelo botão de três linhas no topo.
        </p>
        <ul className="mt-4 space-y-2">
          <Ponto icone={House}>Visão Geral: seu dia em um só lugar</Ponto>
          <Ponto icone={Calendar}>Calendário: versão grande, com lista de próximos eventos</Ponto>
          <Ponto icone={BookOpen}>Disciplinas: matérias e conteúdos</Ponto>
        </ul>
      </>
    ),
  },
  {
    titulo: 'Precisou de ajuda? Procure "Como funciona"',
    conteudo: (
      <p className="text-slate-600">
        Cada tela tem um botão "Como funciona" ao lado do título. Ele explica o que cada parte da tela faz.
      </p>
    ),
  },
  {
    titulo: 'Seu perfil fica no topo',
    conteudo: (
      <>
        <p className="text-slate-600">Clique no seu nome, no canto direito, para abrir o menu da conta.</p>
        <ul className="mt-4 space-y-2">
          <Ponto icone={User}>Perfil: os dados da sua conta e suas preferências de estudo</Ponto>
          <Ponto icone={Settings}>Configurações: matérias prontas para adicionar</Ponto>
          <Ponto icone={LogOut}>Sair da conta</Ponto>
        </ul>
      </>
    ),
  },
];

// Tour de boas-vindas, passo a passo. Quem decide quando abrir é o useTourInicial.
export default function TourInicial({ onFechar }) {
  const [passo, setPasso] = useState(0);
  const atual = PASSOS[passo];
  const ultimo = passo === PASSOS.length - 1;

  return (
    <Modal
      titulo={`Passo ${passo + 1} de ${PASSOS.length}`}
      onFechar={onFechar}
      largura="max-w-lg"
      rodape={
        <>
          {!ultimo && (
            <button type="button" onClick={onFechar} className="mr-auto text-sm font-semibold text-slate-600 hover:text-slate-800">
              Pular
            </button>
          )}
          {passo > 0 && (
            <button type="button" onClick={() => setPasso(passo - 1)} className={botaoDiscreto}>
              Voltar
            </button>
          )}
          <button type="button" onClick={() => (ultimo ? onFechar() : setPasso(passo + 1))} className={botaoPrimario}>
            {ultimo ? 'Começar' : 'Próximo'}
          </button>
        </>
      }
    >
      {/* o key refaz a animação a cada passo */}
      <div key={passo} className="animate-fade-in">
        <h3 className="text-2xl font-bold text-navy">{atual.titulo}</h3>
        <div className="mt-2">{atual.conteudo}</div>
      </div>
    </Modal>
  );
}
