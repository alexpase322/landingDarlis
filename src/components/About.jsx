import React from 'react';
import { Heart, Terminal, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <section id="sobre-mi" className="py-24 px-6 bg-[#F5E6D3] overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        
        {/* Columna Izquierda: Foto Polaroid */}
        <div className="w-full md:w-1/2 relative flex justify-center">
          
          {/* Elementos decorativos de fondo */}
          <div className="absolute top-0 right-10 text-[#F4A261] opacity-20">
             <Sparkles size={100} />
          </div>

          <div className="relative group">
            {/* Cinta adhesiva (Washi Tape) simulada con CSS */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-32 h-8 bg-[#FBC4AB]/80 rotate-3 z-20 shadow-sm opacity-90"></div>
            
            {/* La Polaroid */}
            <div className="bg-white p-4 pb-16 shadow-2xl rotate-[-2deg] transition-transform duration-500 group-hover:rotate-0 max-w-sm">
              <div className="overflow-hidden bg-gray-200 aspect-[3/4]">
                {/* Reemplaza con tu foto real */}
                <img 
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=1969&auto=format&fit=crop" 
                  alt="Fundadora trabajando" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="mt-4 text-center font-handwritten text-2xl text-[#1B263B]">
                Creando con el alma
              </div>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Historia */}
        <div className="w-full md:w-1/2 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="h-px w-10 bg-[#1B263B]"></span>
            <span className="text-sm font-bold tracking-widest text-[#1B263B] uppercase">La Historia</span>
          </div>

          <h2 className="font-serif-display text-4xl md:text-5xl text-[#1B263B] leading-tight">
            No somos robots, <br/>
            <span className="text-[#F4A261] italic">somos creadores.</span>
          </h2>

          <p className="text-[#1B263B]/80 text-lg leading-relaxed">
            Cuando empecé en el marketing, noté algo curioso: la gente compraba el mejor curso de embudos de venta, pero fracasaba porque tenía <strong className="font-semibold">bloqueos mentales</strong> con el dinero. O al revés: gente con una mentalidad increíble pero abrumada por la tecnología.
          </p>

          <p className="text-[#1B263B]/80 text-lg leading-relaxed">
            Por eso creé esta agencia híbrida. <br/>
            Aquí no solo te entregamos una <strong>Landing Page</strong> perfecta o una automatización en Notion; te ayudamos a reprogramar tu mente para que te sientas merecedor del éxito que esos sistemas van a traerte.
          </p>

          {/* Iconos de valores */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="flex items-center gap-3 bg-[#FFF1E6] p-4 rounded-lg shadow-sm border border-[#1B263B]/5">
              <Terminal className="text-[#F4A261]" />
              <span className="font-semibold text-[#1B263B] text-sm">Tecnología</span>
            </div>
            <div className="flex items-center gap-3 bg-[#FFF1E6] p-4 rounded-lg shadow-sm border border-[#1B263B]/5">
              <Heart className="text-[#F4A261]" />
              <span className="font-semibold text-[#1B263B] text-sm">Humanidad</span>
            </div>
          </div>

          <div className="pt-6">
            <p className="font-handwritten text-3xl text-[#1B263B] rotate-2">
              Tu socia digital, [Darlis Franco]
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;