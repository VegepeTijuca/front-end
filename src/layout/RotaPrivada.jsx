import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { precisaDeSetup } from '../services/setupPendente';

// Sem login, manda pro /login guardando a página tentada ("de") pra voltar nela depois.
// Logado sem ter feito o setup, fica preso no /setup-usuario até concluir (ou pular).
export default function RotaPrivada() {
  const { autenticado, user, visitante } = useAuth();
  const location = useLocation();

  if (!autenticado) {
    return <Navigate to="/login" replace state={{ de: location.pathname }} />;
  }

  if (precisaDeSetup(user, visitante) && location.pathname !== '/setup-usuario') {
    return <Navigate to="/setup-usuario" replace />;
  }
  return <Outlet />;
}
