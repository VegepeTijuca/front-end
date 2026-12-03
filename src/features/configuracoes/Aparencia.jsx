import { Check, Monitor, Moon, Sun } from 'lucide-react';
import useTema from '../../hooks/useTema';

const OPCOES = [
  { valor: 'claro', Icone: Sun, nome: 'Claro', texto: 'Fundo branco, como sempre.' },
  { valor: 'escuro', Icone: Moon, nome: 'Escuro', texto: 'Descansa a vista à noite.' },
  { valor: 'auto', Icone: Monitor, nome: 'Automático', texto: 'Segue o tema do seu dispositivo.' },
];

// Cores fixas das miniaturas: elas mostram cada tema, então não podem seguir o tema que está ativo.
const CLARO = { pagina: '#F4F6FA', cartao: '#FFFFFF', linha: '#D9E0EC', texto: '#00264D' };
const ESCURO = { pagina: '#0B1220', cartao: '#131C2E', linha: '#2A3754', texto: '#E8EEFB' };

// O app em miniatura: menu lateral, título com botão e três blocos.
function Tela({ pagina, cartao, linha, texto }) {
  return (
    <>
      <rect width="160" height="100" fill={pagina} />
      <rect width="28" height="100" fill="#00264D" />
      <rect x="7" y="14" width="14" height="4" rx="2" fill="#FFFFFF" opacity="0.9" />
      <rect x="7" y="26" width="14" height="4" rx="2" fill="#FFFFFF" opacity="0.35" />
      <rect x="7" y="36" width="14" height="4" rx="2" fill="#FFFFFF" opacity="0.35" />

      <rect x="38" y="12" width="44" height="7" rx="3.5" fill={texto} />
      <rect x="124" y="11" width="28" height="9" rx="4.5" fill="#004A8F" />

      <rect x="38" y="28" width="54" height="32" rx="6" fill={cartao} stroke={linha} />
      <rect x="46" y="37" width="28" height="4" rx="2" fill={texto} opacity="0.75" />
      <rect x="46" y="46" width="18" height="4" rx="2" fill={linha} />

      <rect x="98" y="28" width="54" height="32" rx="6" fill={cartao} stroke={linha} />
      <rect x="106" y="37" width="24" height="4" rx="2" fill={texto} opacity="0.75" />
      <rect x="106" y="46" width="30" height="4" rx="2" fill={linha} />

      <rect x="38" y="68" width="114" height="24" rx="6" fill={cartao} stroke={linha} />
      <rect x="46" y="77" width="60" height="4" rx="2" fill={linha} />
    </>
  );
}

// No automático, a miniatura é metade clara, metade escura.
function Miniatura({ tema }) {
  return (
    <svg viewBox="0 0 160 100" aria-hidden="true" className="block h-auto w-full">
      {tema === 'auto' ? (
        <>
          <defs>
            <clipPath id="miniatura-auto">
              <polygon points="0,0 160,0 0,100" />
            </clipPath>
          </defs>
          <Tela {...ESCURO} />
          <g clipPath="url(#miniatura-auto)">
            <Tela {...CLARO} />
          </g>
        </>
      ) : (
        <Tela {...(tema === 'claro' ? CLARO : ESCURO)} />
      )}
    </svg>
  );
}

// Escolha do tema do app. Fica salva neste navegador e vale só dentro do app (as páginas públicas são sempre claras).
export default function Aparencia() {
  const { preferencia, definir } = useTema();

  return (
    <div role="radiogroup" aria-label="Aparência do app" className="grid gap-4 sm:grid-cols-3">
      {OPCOES.map(({ valor, Icone, nome, texto }) => {
        const ativa = preferencia === valor;
        return (
          <button
            key={valor}
            type="button"
            role="radio"
            aria-checked={ativa}
            onClick={() => definir(valor)}
            className={`flex h-full flex-col overflow-hidden rounded-2xl border bg-white text-left outline-none transition focus-visible:ring-4 focus-visible:ring-brand/20 ${
              ativa ? 'border-brand ring-2 ring-inset ring-brand/20' : 'border-slate-200 hover:border-brand/50'
            }`}
          >
            <div className="w-full shrink-0 border-b border-slate-200">
              <Miniatura tema={valor} />
            </div>
            <div className="flex items-start gap-3 p-4">
              <Icone className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-slate-900">{nome}</span>
                <span className="mt-0.5 block text-sm text-slate-500">{texto}</span>
              </span>
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white ${
                  ativa ? '' : 'invisible'
                }`}
                aria-hidden="true"
              >
                <Check className="h-4 w-4" />
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
