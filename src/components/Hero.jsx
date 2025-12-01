import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    // Fondo Nude base
    <section className="min-h-screen pt-24 flex flex-col md:flex-row items-center bg-[#F5E6D3] overflow-hidden">
      
      {/* Columna Izquierda: Contenido */}
      <div className="w-full md:w-1/2 px-6 md:px-20 py-12 flex flex-col justify-center relative z-10">
        
        {/* Animación de entrada */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Detalle casero/manuscrito */}
          <span className="font-handwritten text-4xl text-[#F4A261] block mb-2 -rotate-2">
            Hola, transformemos tu negocio
          </span>

          <h1 className="font-serif-display text-5xl md:text-7xl text-[#1B263B] font-bold mb-6 leading-[1.1]">
            Transforma <br/> 
            tu Mente. <br />
            <span className="italic font-light">Escala Digital.</span>
          </h1>

          <p className="text-lg text-[#1B263B]/80 mb-8 max-w-md leading-relaxed">
            Fusionamos estrategia digital, automatización e IA con la reprogramación mental que necesitas para sostener el éxito.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            {/* Botón Principal Durazno */}
            <button className="bg-[#F4A261] text-white px-8 py-4 rounded-full hover:bg-[#e08e50] transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 font-semibold flex items-center gap-2 group">
              Empezar ahora 
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
            </button>
            
            {/* Botón Secundario (Video) */}
            <button className="flex items-center gap-3 text-[#1B263B] hover:text-[#F4A261] transition-colors px-4 py-2">
              <div className="w-10 h-10 rounded-full border border-[#1B263B]/30 flex items-center justify-center">
                <Play size={14} fill="currentColor" />
              </div>
              <span className="font-medium">Ver cómo funciona</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Columna Derecha: Imagen Estilo "Collage" */}
      <div className="w-full md:w-1/2 h-[60vh] md:h-screen relative">
        {/* Forma decorativa de fondo (mancha rosa) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-[#FBC4AB]/50 rounded-full blur-3xl -z-0"></div>

        {/* Contenedor de la imagen principal */}
        <div className="w-full h-full flex items-center justify-center relative z-10">
           {/* Imagen placeholder - Reemplaza src con tu foto */}
           <div className="relative w-[80%] h-[70%]">
              <img 
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1974&auto=format&fit=crop" 
                alt="Agencia Creativa" 
                className="w-full h-full object-cover rounded-t-[100px] rounded-b-[20px] shadow-2xl border-4 border-[#FFF1E6]"
              />
              
              {/* Tarjeta flotante "Productividad" */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute top-10 -left-10 bg-[#FFF1E6] p-4 rounded-xl shadow-lg max-w-[180px]"
              >
                <div className="flex gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                </div>
                <p className="text-xs text-gray-500 font-mono">Reprogramación Mental</p>
                <div className="w-full bg-gray-200 h-2 mt-2 rounded-full">
                    <div className="bg-[#1B263B] h-2 rounded-full w-[80%]"></div>
                </div>
              </motion.div>

              {/* Tarjeta flotante "Ventas" */}
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5, delay: 1 }}
                className="absolute bottom-10 -right-4 bg-[#1B263B] p-4 rounded-xl shadow-lg"
              >
                 <p className="text-[#FFF1E6] text-sm font-bold">Automatizaciones</p>
                 <p className="text-[#F4A261] text-xs">Activas 24/7</p>
              </motion.div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;