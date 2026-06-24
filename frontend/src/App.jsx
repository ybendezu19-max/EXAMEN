import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import UsuariosPage from './pages/UsuariosPage';
import EquiposPage from './pages/EquiposPage';
import PrestamosPage from './pages/PrestamosPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="usuarios" element={<UsuariosPage />} />
          <Route path="equipos" element={<EquiposPage />} />
          <Route path="prestamos" element={<PrestamosPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;