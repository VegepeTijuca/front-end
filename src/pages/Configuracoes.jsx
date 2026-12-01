import { useLocation } from 'react-router-dom';
import { Database, Library, Palette, Timer } from 'lucide-react';
import CabecalhoPagina from '../ui/CabecalhoPagina';
import AbaPagina from '../ui/AbaPagina';
import PainelPagina from '../ui/PainelPagina';
import Aparencia from '../features/configuracoes/Aparencia';
import TimerPadrao from '../features/configuracoes/TimerPadrao';
import PacotesMaterias from '../features/configuracoes/PacotesMaterias';
import DadosApp from '../features/configuracoes/DadosApp';

// Âncoras válidas. A primeira abre quando a URL não tem #, ou tem um que não existe.
const IDS = ['aparencia', 'timer', 'materias', 'dados'];

// Página /configuracoes: menu à esquerda e uma seção por vez à direita.
// A seção aberta vem do # da URL (por exemplo, /configuracoes#materias).
export default function Configuracoes() {
  const { hash } = useLocation();
  const pedido = hash.slice(1);
  const ativa = IDS.includes(pedido) ? pedido : IDS[0];

  return (
    <main className="mx-auto max-w-5xl px-6 py-8 md:px-12">
      <CabecalhoPagina titulo="Configurações" descricao="Ajuste o app ao seu jeito de estudar." />

      <div className="mt-2 grid animate-fade-up gap-6 md:grid-cols-[14rem_1fr] md:gap-10">
        <nav
          aria-label="Seções das configurações"
          className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 md:sticky md:top-8 md:mx-0 md:flex-col md:self-start md:overflow-visible md:px-0 md:pb-0"
        >
          <AbaPagina id="aparencia" Icone={Palette} ativa={ativa === 'aparencia'}>
            Aparência
          </AbaPagina>
          <AbaPagina id="timer" Icone={Timer} ativa={ativa === 'timer'}>
            Timer padrão
          </AbaPagina>
          <AbaPagina id="materias" Icone={Library} ativa={ativa === 'materias'}>
            Matérias prontas
          </AbaPagina>
          <AbaPagina id="dados" Icone={Database} ativa={ativa === 'dados'}>
            Dados
          </AbaPagina>
        </nav>

        <div className="min-w-0">
          <PainelPagina
            id="aparencia"
            ativa={ativa === 'aparencia'}
            titulo="Aparência"
            texto="Tema claro, escuro ou o do seu dispositivo."
          >
            <Aparencia />
          </PainelPagina>

          <PainelPagina
            id="timer"
            ativa={ativa === 'timer'}
            titulo="Timer padrão"
            texto="O timer que já vem preenchido ao iniciar os estudos."
          >
            <TimerPadrao />
          </PainelPagina>

          <PainelPagina
            id="materias"
            ativa={ativa === 'materias'}
            titulo="Kits de matérias"
            texto="Escolha um kit e adicione de uma vez as disciplinas e os conteúdos: ENEM, Ensino Médio, concursos, programação e mais."
          >
            <PacotesMaterias />
          </PainelPagina>

          <PainelPagina
            id="dados"
            ativa={ativa === 'dados'}
            titulo="Dados"
            texto="Tour de boas-vindas e, no modo visitante, os dados deste navegador."
          >
            <DadosApp />
          </PainelPagina>
        </div>
      </div>
    </main>
  );
}
