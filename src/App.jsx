import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdminRouter from './admin/AdminRouter';

// Pages
import Home from './pages/Home';
import Enfoque from './pages/Enfoque';
import EspecialidadesPage from './pages/Especialidades';
import ExperienciaPage from './pages/Experiencia';
import SalaVirtual from './pages/SalaVirtual';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Public site wrapper (with Navbar + Footer)
function PublicSite() {
  return (
    <div className="min-h-screen font-sans selection:bg-orange-200 selection:text-orange-900">
      <Navbar />
      <div className="page-enter">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/enfoque" element={<Enfoque />} />
          <Route path="/especialidades" element={<EspecialidadesPage />} />
          <Route path="/experiencia" element={<ExperienciaPage />} />
          <Route path="/sala/:roomId" element={<SalaVirtual />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* ── Admin panel (isolated — no Navbar/Footer) ── */}
        <Route path="/admin/*" element={<AdminRouter />} />

        {/* ── Public website ── */}
        <Route path="/*" element={<PublicSite />} />
      </Routes>
    </Router>
  );
}

export default App;

