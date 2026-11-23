import FormSetupUsuario from '../features/auth/FormSetupUsuario';

// Página /setup-usuario. Só entra logado: quem protege é a RotaPrivada no App.jsx.
export default function SetupUsuario() {
  return <FormSetupUsuario />;
}
