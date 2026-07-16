import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Fab from './components/Fab';
import Home from './pages/Home';
import AreaPage from './pages/AreaPage';
import Mentoria from './pages/Mentoria';

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

export default function App() {
  return (
    <>
      <Header />
      <ScrollToHash />
      <main style={{ paddingTop: 66 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/area/:area" element={<AreaPage />} />
          <Route path="/mentoria" element={<Mentoria />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <Fab />
    </>
  );
}
