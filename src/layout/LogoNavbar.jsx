// Logo do menu: nome completo na barra aberta, só o "Ʌ" na recolhida (as duas empilhadas, trocando a opacidade).
export default function LogoNavbar({ compacto }) {
  return (
    <span className="relative block h-full w-full">
      <span
        aria-hidden="true"
        className={`absolute inset-0 grid place-items-center transition-opacity duration-300 ${
          compacto ? 'opacity-100 delay-100' : 'opacity-0'
        }`}
      >
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-3xl font-bold leading-none text-blue-500">
          Ʌ
        </span>
      </span>

      <span
        className={`absolute inset-0 flex items-center justify-center whitespace-nowrap text-4xl font-extrabold tracking-tight text-blue-500 transition-opacity duration-300 ${
          compacto ? 'opacity-0' : 'opacity-100 delay-100'
        }`}
      >
        CL<span className="font-bold">Ʌ</span>SS.ME
      </span>
    </span>
  );
}
