import { criarDisciplina, listarDisciplinas, removerDisciplina } from './disciplinaService';
import { criarConteudo } from './conteudoService';
import { criarTimer, definirTimerPadrao, listarTimers } from './timerService';
import { criarEvento, listarEventos } from './eventService';
import { HORARIO_POR_PERIODO, PACOTES_MATERIAS, TIMERS_SUGERIDOS } from '../data/presets';
import { dataISO } from '../utils/datas';

// Cria uma matéria e os conteúdos dela (em paralelo).
// Se um conteúdo falhar, apaga a matéria pra não ficar pela metade.
async function criarMateria(materia) {
  const disciplina = await criarDisciplina({ name: materia.nome, descricao: '' });
  const id = disciplina.id ?? disciplina._id;
  try {
    await Promise.all(
      materia.conteudos.map((conteudo) => criarConteudo({ name: conteudo, descricao: '', disciplina_id: id }))
    );
  } catch (err) {
    await removerDisciplina(id).catch(() => {}); // se nem apagar der, deixa quieto
    throw err;
  }
}

// Cria as disciplinas de um pacote, pulando as que já existem (mesmo nome). Devolve quantas criou.
export async function adicionarPacote(pacote) {
  const existentes = (await listarDisciplinas()).map((d) => d.name.trim().toLowerCase());
  let criadas = 0;

  for (const materia of pacote.materias) {
    if (existentes.includes(materia.nome.toLowerCase())) continue;
    await criarMateria(materia);
    criadas += 1;
  }
  return criadas;
}

// ---------- pré-preenchimento depois do setup ----------

// Pacotes que combinam com a área ou com o objetivo (ex.: Tecnologia + Passar em uma prova = 2 pacotes)
async function aplicarDisciplinas({ area, objetivo }) {
  const pacotes = PACOTES_MATERIAS.filter((p) => p.combina.includes(area) || p.combina.includes(objetivo));
  for (const pacote of pacotes) await adicionarPacote(pacote);
}

// Cria o timer que combina com o tempo por dia (ou reaproveita um com o mesmo nome) e marca como padrão
async function aplicarTimer({ tempo }) {
  const sugerido = TIMERS_SUGERIDOS.find((t) => t.tempo === tempo);
  if (!sugerido) return;
  const existente = (await listarTimers()).find((t) => t.nome === sugerido.nome);
  const timer = existente ?? (await criarTimer({ nome: sugerido.nome, foco: sugerido.foco, pausa: sugerido.pausa }));
  await definirTimerPadrao(timer.id);
}

// Um evento de estudo amanhã, no horário do período escolhido (não repete se já existir)
async function aplicarEvento({ area, areaOutro, periodo }) {
  const hora = HORARIO_POR_PERIODO[periodo];
  if (!hora) return;
  const amanha = new Date();
  amanha.setDate(amanha.getDate() + 1);
  const title = `Estudar ${area === 'Outro' ? areaOutro || 'meus estudos' : area}`;
  if ((await listarEventos()).some((e) => e.title === title)) return;
  await criarEvento({ title, start: `${dataISO(amanha)}T${hora}`, allDay: false });
}

// Pré-preenche disciplinas, timer padrão e calendário com as respostas do setup.
// Cada parte é independente e nunca lança: se uma falhar, o setup continua.
export async function aplicarPresets(respostas) {
  await Promise.allSettled([aplicarDisciplinas(respostas), aplicarTimer(respostas), aplicarEvento(respostas)]);
}
