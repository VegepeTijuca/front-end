import CardDisciplina from './CardDisciplina';
import { PALETA } from './cores';

// Lista da página Disciplinas: título e um card por disciplina. "onAlterada" recarrega a lista.
export default function ListaDisciplinas({ disciplinas, onAlterada }) {
  return (
    <section>
      <div className="mb-3 flex items-baseline gap-3 px-1">
        <h2 className="text-xl font-extrabold text-navy">Suas disciplinas</h2>
        <span className="text-sm font-semibold text-slate-400">{disciplinas.length}</span>
      </div>

      {/* divide-y = um filete fino entre cada item */}
      <div className="divide-y divide-slate-200 rounded-3xl bg-white px-5 shadow-sm sm:px-8">
        {disciplinas.map((d, i) => (
          // atraso escalonado (máx. 8) na entrada dos cards
          <div key={d.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 8) * 70}ms` }}>
            {/* as cores se repetem em ciclo */}
            <CardDisciplina
              id={d.id}
              nomeDisciplina={d.name}
              descricao={d.descricao}
              cor={PALETA[i % PALETA.length]}
              onAlterada={onAlterada}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
