// Logo exibido na navbar: símbolo compacto ou nome completo.
export default function LogoNavbar({ compacto = false }) {
  // Se o componente receber compacto ={true}, o logo mostrará apenas Ʌ
  return (
    // Mantém as versões sobrepostas e alterna a transparência delas.
    <span className="relative block h-full w-full">
      {/* Versão compacta com o símbolo "Ʌ". */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 grid place-items-center select-none transition-opacity duration-300 ${
          compacto ? 'opacity-100 delay-100' : 'opacity-0'
        }`}
      >
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-3xl font-bold leading-none text-blue-500">
          Ʌ
        </span>
      </span>

      {/* Versão completa com o nome "CLɅSS.ME". */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex items-center justify-center select-none whitespace-nowrap text-4xl font-extrabold tracking-tight text-blue-500 transition-opacity duration-300 ${
          compacto ? 'opacity-0' : 'opacity-100 delay-100'
        }`}
      >
        CL<span className="font-bold">Ʌ</span>SS.ME
      </span>
    </span>
  );
}
