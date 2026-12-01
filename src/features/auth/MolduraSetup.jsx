import AuthLayout from './AuthLayout';
import PassosCadastro from './PassosCadastro';

// Moldura do setup (passos 2 e 3 do cadastro). Usa o mesmo AuthLayout do cadastro, então o painel azul
// é igual nas duas telas e só os passos e o formulário mudam: a troca de etapa fica contínua.
// "passo" é a etapa atual (2 = perguntas, 3 = tudo pronto); "detalhe" é o andamento dentro dela.
export default function MolduraSetup({ passo = 2, detalhe, children }) {
  const painel = (
    <>
      <span className="inline-block rounded-full bg-white/20 px-5 py-2.5 text-sm font-medium backdrop-blur">
        {passo === 3 ? 'Tudo certo!' : 'Quase lá!'}
      </span>

      <h1 className="mt-6 max-w-md text-6xl font-extrabold leading-[1.1] tracking-tight">
        {passo === 3 ? 'Sua conta está pronta!' : 'Vamos personalizar seus estudos'}
      </h1>

      <p className="mt-6 max-w-md text-lg leading-snug text-white/80">
        {passo === 3
          ? 'Agora é só começar a organizar sua rotina.'
          : 'Leva menos de um minuto e você pode mudar tudo depois.'}
      </p>

      <PassosCadastro atual={passo} detalhe={detalhe} />
    </>
  );

  return (
    <AuthLayout painel={painel} larguraForm="max-w-lg">
      {children}
    </AuthLayout>
  );
}
