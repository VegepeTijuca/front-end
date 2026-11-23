import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

// Página /visitante: atalho que liga o modo visitante e já manda pro painel.
// Não mostra nada, só redireciona.
export default function EntradaVisitante() {
  const { entrarVisitante } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    entrarVisitante();
    navigate('/dashboard', { replace: true });
  }, [entrarVisitante, navigate]);

  return null;
}
