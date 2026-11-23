import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { PERMITIR_VISITANTE } from '../../services/visitante';

// Botão "entrar sem conta" (some se PERMITIR_VISITANTE for false). O visual vem do className.
export default function BotaoVisitante({ className = '', children = 'Entrar sem conta' }) {
  const { entrarVisitante } = useAuth();
  const navigate = useNavigate();

  if (!PERMITIR_VISITANTE) return null;

  // Liga o modo visitante e vai direto pro painel
  function entrar() {
    entrarVisitante();
    navigate('/dashboard');
  }

  return (
    <button type="button" onClick={entrar} className={className}>
      {children}
    </button>
  );
}
