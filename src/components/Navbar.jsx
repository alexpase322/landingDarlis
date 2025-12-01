import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Servicios', href: '#servicios' },
    { name: 'Sobre Mí', href: '#sobre-mi' },
    { name: 'Recursos', href: '#recursos' },
  ];

  return (
    // Fondo "Casi Blanco" con transparencia y blur
    <nav className="fixed w-full z-50 bg-[#FFF1E6]/90 backdrop-blur-md shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Logo */}
          <div className="shrink-0 flex items-center gap-2">
            {/* Un pequeño toque "casero": un círculo durazno */}
            <div className="w-3 h-3 rounded-full bg-[#F4A261]"></div>
            <h1 className="font-serif-display text-2xl text-[#1B263B] font-bold tracking-wider cursor-pointer">
              Darlis Franco Agency
            </h1>
          </div>

          {/* Menú Desktop */}
          <div className="hidden md:flex space-x-8 items-center">
            {links.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-[#1B263B] hover:text-[#F4A261] transition-colors font-medium text-sm tracking-wide uppercase"
              >
                {link.name}
              </a>
            ))}
            
            {/* Botón CTA */}
            <button className="border border-[#1B263B] text-[#1B263B] px-6 py-2 rounded-full hover:bg-[#1B263B] hover:text-[#FFF1E6] transition-all duration-300 font-medium text-sm">
              Agendar Mentoría
            </button>
          </div>

          {/* Icono Menú Móvil */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#1B263B]">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Móvil Desplegable */}
      {isOpen && (
        <div className="md:hidden bg-[#FFF1E6] absolute w-full shadow-lg border-t border-[#FBC4AB]">
          <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col items-center">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 text-[#1B263B] text-lg font-medium hover:text-[#F4A261]"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="mt-4 w-full bg-[#1B263B] text-[#FFF1E6] py-3 rounded-lg font-bold shadow-md">
              Agendar Mentoría
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;