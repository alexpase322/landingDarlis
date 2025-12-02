import React from 'react';
import { Instagram, Linkedin, Youtube, Mail, ArrowUpRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#1B263B] text-[#FFF1E6] pt-24 pb-10 px-6 border-t border-[#F4A261]/20 relative overflow-hidden">
      
      {/* Decoración de fondo */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#F4A261]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          
          {/* Columna 1: Marca y Misión (4 columnas de ancho) */}
          <div className="md:col-span-4 space-y-6">
            <Link to="/" className="inline-block">
              <h2 className="font-serif-display text-3xl font-bold tracking-wide">
                TU AGENCIA<span className="text-[#F4A261]">.</span>
              </h2>
            </Link>
            <p className="text-[#FFF1E6]/70 leading-relaxed font-light">
              Somos el puente entre tu potencial mental y tu expansión digital. 
              Creamos ecosistemas de venta, contenido estético y te damos las herramientas de productividad para sostenerlo.
            </p>
            <div className="flex gap-4 pt-2">
              <SocialIcon icon={<Instagram size={20} />} href="#" />
              <SocialIcon icon={<Linkedin size={20} />} href="#" />
              <SocialIcon icon={<Youtube size={20} />} href="#" />
            </div>
          </div>

          {/* Columna 2: Servicios - Tecnología (2 col) */}
          <div className="md:col-span-2">
            <h4 className="font-bold text-lg mb-6 text-[#FBC4AB] font-serif-display">Tecnología</h4>
            <ul className="space-y-3 text-sm text-[#FFF1E6]/70">
              <FooterLink text="Funnels de Venta" />
              <FooterLink text="Automatizaciones" />
              <FooterLink text="Pasarelas de Pago" />
              <FooterLink text="Landing Pages" />
              <FooterLink text="Enseñanza IA" />
            </ul>
          </div>

          {/* Columna 3: Servicios - Creativo (2 col) */}
          <div className="md:col-span-2">
            <h4 className="font-bold text-lg mb-6 text-[#FBC4AB] font-serif-display">Creativo</h4>
            <ul className="space-y-3 text-sm text-[#FFF1E6]/70">
              <FooterLink text="Edición CapCut" />
              <FooterLink text="Diseño Canva" />
              <FooterLink text="Contenido UGC" />
              <FooterLink text="Creación Ebooks" />
              <FooterLink text="Community Manager" />
            </ul>
          </div>

          {/* Columna 4: Servicios - Growth (2 col) */}
          <div className="md:col-span-2">
            <h4 className="font-bold text-lg mb-6 text-[#FBC4AB] font-serif-display">Crecimiento</h4>
            <ul className="space-y-3 text-sm text-[#FFF1E6]/70">
              <FooterLink text="Mentorías 1:1" />
              <FooterLink text="Reprogramación" />
              <FooterLink text="Productividad" />
              <FooterLink text="Notion Setup" />
              <FooterLink text="Finanzas Personales" />
            </ul>
          </div>

          {/* Columna 5: Contacto Rápido (2 col) */}
          <div className="md:col-span-2">
            <h4 className="font-bold text-lg mb-6 text-[#FBC4AB] font-serif-display">Contacto</h4>
            <div className="space-y-4">
              <a href="mailto:hola@tuagencia.com" className="flex items-center gap-2 text-sm text-[#FFF1E6]/80 hover:text-[#F4A261] transition-colors">
                <Mail size={16} /> hola@tuagencia.com
              </a>
              <a href="#" className="flex items-center gap-2 text-sm text-[#FFF1E6]/80 hover:text-[#F4A261] transition-colors">
                <Phone size={16} /> +57 300 123 4567
              </a>
              <button className="mt-4 border border-[#F4A261] text-[#F4A261] px-4 py-2 rounded-lg text-xs font-bold hover:bg-[#F4A261] hover:text-[#1B263B] transition-all w-full">
                Agendar Llamada
              </button>
            </div>
          </div>

        </div>

        {/* Separador */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#FFF1E6]/20 to-transparent mb-8"></div>

        {/* Legal y Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-[#FFF1E6]/40">
          <p>© 2024 Tu Agencia Digital. Hecho con ♡ y Código.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/politicas" className="hover:text-[#FBC4AB] transition-colors">Política de Privacidad</Link>
            <Link to="/terminos" className="hover:text-[#FBC4AB] transition-colors">Términos y Condiciones</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Componentes auxiliares
const SocialIcon = ({ icon, href }) => (
  <a 
    href={href} 
    className="w-9 h-9 rounded-full bg-[#FFF1E6]/5 flex items-center justify-center hover:bg-[#F4A261] hover:text-[#1B263B] transition-all duration-300"
  >
    {icon}
  </a>
);

const FooterLink = ({ text }) => (
  <li>
    <Link to="/servicios" className="flex items-center gap-2 hover:text-[#F4A261] hover:translate-x-1 transition-all group">
      {text}
    </Link>
  </li>
);

export default Footer;