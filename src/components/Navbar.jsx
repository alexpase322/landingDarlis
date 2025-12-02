import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom'; // Importamos Link

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  // Actualizamos los enlaces para que apunten a las rutas
  const links = [
    { name: 'Inicio', path: '/' },
    { name: 'Servicios', path: '/servicios' },
    { name: 'Mentorías', path: '/mentorias' },
    { name: 'Recursos', path: '/recursos' },
    { name: 'Sobre Mí', path: '/sobre-mi' },
    { name: 'Contacto', path: '/contacto' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-[#FFF1E6]/90 backdrop-blur-md shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Logo con Link al inicio */}
          <Link to="/" className="shrink-0 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#F4A261]"></div>
            <h1 className="font-serif-display text-2xl text-[#1B263B] font-bold tracking-wider cursor-pointer">
              TU AGENCIA
            </h1>
          </Link>

          {/* Menú Desktop */}
          <div className="hidden md:flex space-x-8 items-center">
            {links.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="text-[#1B263B] hover:text-[#F4A261] transition-colors font-medium text-sm tracking-wide uppercase"
              >
                {link.name}
              </Link>
            ))}
            
            <button 
              onClick={() => navigate('/mentorias')}
              className="border border-[#1B263B] text-[#1B263B] px-6 py-2 rounded-full hover:bg-[#1B263B] hover:text-[#FFF1E6] transition-all duration-300 font-medium text-sm"
            >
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

      {/* Menú Móvil */}
      {isOpen && (
        <div className="md:hidden bg-[#FFF1E6] absolute w-full shadow-lg border-t border-[#FBC4AB]">
          <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col items-center">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="block px-3 py-2 text-[#1B263B] text-lg font-medium hover:text-[#F4A261]"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;