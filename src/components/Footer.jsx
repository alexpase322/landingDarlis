import React from 'react';
import { Instagram, Linkedin, Youtube, Mail, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1B263B] text-[#FFF1E6] pt-20 pb-10 px-6 border-t border-[#FFF1E6]/10">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Columna 1: Marca */}
          <div className="col-span-1 md:col-span-2">
            <h2 className="font-serif-display text-3xl font-bold mb-6">
              TU AGENCIA<span className="text-[#F4A261]">.</span>
            </h2>
            <p className="text-[#FFF1E6]/70 max-w-sm mb-8 leading-relaxed">
              Fusionando estrategia digital, diseño minimalista y reprogramación mental para emprendedores que buscan expansión real.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<Instagram size={20} />} href="#" />
              <SocialIcon icon={<Linkedin size={20} />} href="#" />
              <SocialIcon icon={<Youtube size={20} />} href="#" />
              <SocialIcon icon={<Mail size={20} />} href="#" />
            </div>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-[#FBC4AB]">Explora</h4>
            <ul className="space-y-4">
              <FooterLink text="Servicios" />
              <FooterLink text="Mentorías" />
              <FooterLink text="Recursos Gratuitos" />
              <FooterLink text="Sobre Mí" />
            </ul>
          </div>

          {/* Columna 3: Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-[#FBC4AB]">Únete al Ecosistema</h4>
            <p className="text-sm text-[#FFF1E6]/60 mb-4">
              Recibe tips de productividad, Notion e IA semanalmente.
            </p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Tu correo electrónico" 
                className="bg-[#FFF1E6]/5 border border-[#FFF1E6]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#F4A261] transition-colors"
              />
              <button className="bg-[#F4A261] text-[#1B263B] font-bold py-3 rounded-lg hover:bg-[#e08e50] transition-colors text-sm">
                Suscribirme
              </button>
            </form>
          </div>
        </div>

        {/* Separador */}
        <div className="h-px w-full bg-[#FFF1E6]/10 mb-8"></div>

        {/* Legal y Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-[#FFF1E6]/40">
          <p>© 2025 Tu Agencia Digital. Todos los derechos reservados.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#FBC4AB] transition-colors">Política de Privacidad</a>
            <a href="#" className="hover:text-[#FBC4AB] transition-colors">Términos y Condiciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Componentes auxiliares para no repetir código
const SocialIcon = ({ icon, href }) => (
  <a 
    href={href} 
    className="w-10 h-10 rounded-full bg-[#FFF1E6]/10 flex items-center justify-center hover:bg-[#F4A261] hover:text-[#1B263B] transition-all duration-300"
  >
    {icon}
  </a>
);

const FooterLink = ({ text }) => (
  <li>
    <a href="#" className="flex items-center gap-2 text-[#FFF1E6]/70 hover:text-[#F4A261] transition-colors group">
      {text}
      <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
    </a>
  </li>
);

export default Footer;