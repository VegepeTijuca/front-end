import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AuthProvider from './context/AuthProvider';
import AppLayout from './layout/AppLayout';
import RotaPrivada from './layout/RotaPrivada';
import RotaPublica from './layout/RotaPublica';
import Inicial from './pages/Inicial';
import Dashboard from './pages/Dashboard';
import Calendario from './pages/Calendario';
import SetupUsuario from './pages/SetupUsuario';
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import Disciplinas from './pages/Disciplinas';
import EmBreve from './pages/EmBreve';
import Configuracoes from './pages/Configuracoes';
import Perfil from './pages/Perfil';
import Sobre from './pages/Sobre';
import RecuperarSenha from './pages/RecuperarSenha';
import EntradaVisitante from './pages/EntradaVisitante';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* públicas: landing page, login e cadastro */}
          <Route path="/" element={<Inicial />} />
          <Route element={<RotaPublica />}>
            <Route path="/login" element={<Login />} />
            <Route path="/cadastro" element={<Cadastro />} />
          </Route>
          <Route path="/recuperar-senha" element={<RecuperarSenha />} />
          {/* atalho do modo visitante: abre o app sem backend */}
          <Route path="/visitante" element={<EntradaVisitante />} />

          {/* só para quem está logado */}
          <Route element={<RotaPrivada />}>
            <Route path="/setup-usuario" element={<SetupUsuario />} />

            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/calendario" element={<Calendario />} />
              <Route path="/disciplinas" element={<Disciplinas />} />
              <Route path="/perfil" element={<Perfil />} />
              <Route path="/configuracoes" element={<Configuracoes />} />
              <Route path="/sobre" element={<Sobre />} />
            </Route>
          </Route>

          {/* qualquer outro endereço */}
          <Route path="*" element={<EmBreve titulo="Página não encontrada" tela />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
