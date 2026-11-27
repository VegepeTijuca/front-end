import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { precisaDeSetup } from '../services/setupPendente';

// Login e cadastro: quem já está logado não precisa ver. Vai pro setup se ainda falta, senão pro painel.
export default function RotaPublica() {
  const { autenticado, user, visitante } = useAuth();
  if (!autenticado) return <Outlet />;
  return <Navigate to={precisaDeSetup(user, visitante) ? '/setup-usuario' : '/dashboard'} replace />;
}
