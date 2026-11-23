// Título do formulário e os textinhos de apoio embaixo (passa os <p> como children).
export default function CabecalhoAuth({ titulo, children }) {
  return (
    <header className="space-y-2">
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">{titulo}</h2>
      {children}
    </header>
  );
}
