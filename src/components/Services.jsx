import React from 'react';
import { Brain, PenTool, Rocket } from 'lucide-react';

const Services = () => {
  const pillars = [
    {
      id: 1,
      icon: <Brain size={40} strokeWidth={1.5} />,
      title: "Mente & Gestión",
      desc: "El éxito empieza dentro. Organizamos tu cerebro y tus finanzas.",
      tags: ["Reprogramación", "Finanzas", "Notion", "Productividad"],
      color: "bg-[#FFF1E6]" // Casi blanco
    },
    {
      id: 2,
      icon: <PenTool size={40} strokeWidth={1.5} />,
      title: "Diseño & Contenido",
      desc: "Estética minimalista. Creamos videos, ebooks y marcas que atrapan.",
      tags: ["CapCut", "UGC", "Ebooks", "Canva", "CM"],
      color: "bg-[#FBC4AB]" // Rosa Claro
    },
    {
      id: 3,
      icon: <Rocket size={40} strokeWidth={1.5} />,
      title: "Tecnología & Ventas",
      desc: "Sistemas que trabajan por ti. Funnels y automatizaciones IA.",
      tags: ["Funnels", "Automatizaciones", "Pagos", "Landing Pages"],
      color: "bg-[#F4A261]" // Durazno (Destacado)
    }
  ];

  return (
    <section id="servicios" className="py-24 px-6 bg-[#FFF1E6]">
      <div className="max-w-7xl mx-auto">
        
        {/* Encabezado de Sección */}
        <div className="text-center mb-16">
          <h2 className="font-serif-display text-4xl md:text-5xl text-[#1B263B] mb-4">
            Un Ecosistema Completo
          </h2>
          <p className="text-[#1B263B]/70 max-w-2xl mx-auto">
            No necesitas contratar a 5 agencias. Aquí unimos la mentalidad con la tecnología.
          </p>
        </div>

        {/* Grid de Pilares */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <div 
              key={pillar.id}
              className={`${pillar.color} rounded-[30px] p-8 transition-transform hover:-translate-y-2 hover:shadow-xl border border-[#1B263B]/5`}
            >
              <div className="text-[#1B263B] mb-6 bg-white/50 w-20 h-20 rounded-full flex items-center justify-center">
                {pillar.icon}
              </div>
              <h3 className="font-serif-display text-2xl font-bold text-[#1B263B] mb-3">
                {pillar.title}
              </h3>
              <p className="text-[#1B263B]/80 mb-6 leading-relaxed">
                {pillar.desc}
              </p>
              
              {/* Etiquetas de servicios (Tags) */}
              <div className="flex flex-wrap gap-2">
                {pillar.tags.map((tag, index) => (
                  <span key={index} className="text-xs font-semibold uppercase tracking-wider bg-[#1B263B]/10 text-[#1B263B] px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;