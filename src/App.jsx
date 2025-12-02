import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Componentes
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import Testimonial from './components/Testimonial';
// Páginas Nuevas
import ResourcesPage from './pages/ResourcesPage';
import MentorshipPage from './pages/MentorshipPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';

// Componente auxiliar para que al cambiar de página suba el scroll arriba
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Página de Inicio (Landing Page original)
const Home = () => (
  <>
    <Hero />
    <Services />
    <Testimonial />
    <About />
    <Pricing />
    <ContactPage />
  </>
);

function App() {
  return (
    <div className="bg-[#F5E6D3] min-h-screen font-sans selection:bg-[#F4A261] selection:text-[#1B263B]">
      <ScrollToTop />
      <Navbar />
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/servicios" element={<ServicesPage />} />
          <Route path="/mentorias" element={<MentorshipPage />} />
          <Route path="/recursos" element={<ResourcesPage />} />
          {/* Puedes reutilizar el componente About o crear una pagina especifica AboutPage */}
          <Route path="/sobre-mi" element={<div className="pt-20"><About /></div>} />
          <Route path="/contacto" element={<ContactPage />} /> 
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App;
