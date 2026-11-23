import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

// Login e cadastro: quem já está logado não precisa ver, vai direto pro painel.
export default function RotaPublica() {
  const { autenticado } = useAuth();
  return autenticado ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
