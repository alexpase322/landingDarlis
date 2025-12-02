import React from 'react';
import { 
  CheckCircle2, Brain, Sparkles, Rocket, 
  Smartphone, Monitor, PenTool, Database, 
  DollarSign, Video, Calendar, BookOpen 
} from 'lucide-react';

const ServicesPage = () => {
  
  // DATA: Aquí está todo tu catálogo organizado
  const categories = [
    {
      title: "Mente y Gestión",
      subtitle: "El software interno que necesitas para operar.",
      color: "bg-[#FFF1E6]", // Casi blanco
      icon: <Brain size={32} />,
      items: [
        {
          name: "Mentoría 1:1 & Reprogramación",
          desc: "Identificamos bloqueos subconscientes sobre el dinero y el éxito mientras trazamos tu estrategia.",
          includes: ["Sesiones de Zoom", "Auditoría de Creencias", "Plan de Acción"],
          icon: <Brain />
        },
        {
          name: "Productividad & Notion",
          desc: "Construimos tu 'Segundo Cerebro'. Plantillas personalizadas para gestionar tareas y proyectos.",
          includes: ["Setup de Notion", "Sistemas de Hábitos", "Flujos de trabajo"],
          icon: <Database />
        },
        {
          name: "Finanzas Personales",
          desc: "Ordena tus números para poder escalar. Separación de finanzas personales y del negocio.",
          includes: ["Plantilla de Control", "Estrategia de Ahorro", "Pricing de servicios"],
          icon: <DollarSign />
        }
      ]
    },
    {
      title: "Creatividad & Contenido",
      subtitle: "La cara visible de tu marca. Estética y retención.",
      color: "bg-[#FBC4AB]/20", // Rosa suave bajito
      icon: <Sparkles size={32} />,
      items: [
        {
          name: "Edición de Video (CapCut)",
          desc: "Edición dinámica para Reels y TikTok. Subtítulos, transiciones y hooks visuales que retienen.",
          includes: ["Formato Vertical", "Hooks visuales", "Música en tendencia"],
          icon: <Video />
        },
        {
          name: "Diseño Canva & Ebooks",
          desc: "Creación de Lead Magnets (Ebooks) y posts estéticos que mantienen tu identidad visual.",
          includes: ["Diseño Editorial", "Posts para IG", "Presentaciones"],
          icon: <PenTool />
        },
        {
          name: "UGC & Community Manager",
          desc: "Creamos contenido generado por usuario que parece orgánico y gestionamos tu comunidad.",
          includes: ["Videos UGC", "Respuestas a DM", "Calendario de Contenidos"],
          icon: <Smartphone />
        }
      ]
    },
    {
      title: "Tecnología & Automatización",
      subtitle: "La maquinaria que vende mientras duermes.",
      color: "bg-[#E0F4FF]", // Azul muy suave (personalizado para diferenciar)
      icon: <Rocket size={32} />,
      items: [
        {
          name: "Funnels & Landing Pages",
          desc: "Diseño web minimalista enfocado en conversión. Desde la página de captura hasta la venta.",
          includes: ["Copywriting", "Diseño Responsive", "Integración de Pixel"],
          icon: <Monitor />
        },
        {
          name: "Automatizaciones & Pagos",
          desc: "Conexión de Stripe/PayPal, correos automáticos y entrega de productos digitales.",
          includes: ["Stripe/PayPal", "Email Marketing", "Zapier/Make"],
          icon: <CheckCircle2 />
        },
        {
          name: "Enseñanza sobre IA",
          desc: "Aprende a usar ChatGPT y herramientas de IA para crear contenido y correos en segundos.",
          includes: ["Prompts Maestros", "Clases grabadas", "Herramientas de Diseño IA"],
          icon: <BookOpen />
        }
      ]
    }
  ];

  return (
    <div className="bg-[#F5E6D3] min-h-screen pb-24">
      
      {/* Header de la Página */}
      <div className="pt-40 pb-20 px-6 text-center bg-[#1B263B] rounded-b-[50px] shadow-xl mb-16">
        <h1 className="font-serif-display text-5xl md:text-6xl text-[#FFF1E6] mb-6">
          Nuestros Servicios
        </h1>
        <p className="text-[#FFF1E6]/70 max-w-2xl mx-auto text-lg font-light">
          Un catálogo híbrido diseñado para cubrir cada etapa de tu negocio: <br/>
          <span className="text-[#F4A261] font-semibold">Mentalidad, Creación y Sistemas.</span>
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 space-y-24">
        
        {/* Renderizado de Categorías */}
        {categories.map((cat, index) => (
          <div key={index} className="scroll-mt-28" id={cat.title.split(' ')[0].toLowerCase()}>
            
            {/* Título de Categoría */}
            <div className="flex items-center gap-4 mb-10">
              <div className="w-16 h-16 rounded-2xl bg-[#1B263B] text-[#F4A261] flex items-center justify-center shadow-lg">
                {cat.icon}
              </div>
              <div>
                <h2 className="font-serif-display text-3xl md:text-4xl text-[#1B263B] font-bold">
                  {cat.title}
                </h2>
                <p className="text-[#1B263B]/60 font-medium">
                  {cat.subtitle}
                </p>
              </div>
            </div>

            {/* Grid de Servicios dentro de la categoría */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {cat.items.map((item, i) => (
                <div 
                  key={i} 
                  className={`p-8 rounded-[30px] border border-[#1B263B]/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white relative overflow-hidden group`}
                >
                  {/* Icono del servicio */}
                  <div className="mb-6 text-[#1B263B] bg-[#F5E6D3] w-12 h-12 rounded-full flex items-center justify-center group-hover:bg-[#F4A261] transition-colors">
                    {item.icon}
                  </div>

                  <h3 className="font-bold text-xl text-[#1B263B] mb-3">
                    {item.name}
                  </h3>
                  
                  <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                    {item.desc}
                  </p>

                  <div className="bg-[#F5E6D3]/30 p-4 rounded-xl">
                    <span className="text-xs font-bold text-[#1B263B] uppercase tracking-wider mb-2 block">
                      Incluye:
                    </span>
                    <ul className="space-y-2">
                      {item.includes.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-[#1B263B]/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F4A261]"></span>
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              ))}
            </div>
          </div>
        ))}

      </div>

      {/* CTA Final */}
      <div className="mt-24 max-w-4xl mx-auto px-6">
        <div className="bg-[#F4A261] rounded-[40px] p-12 text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="font-serif-display text-3xl md:text-4xl text-[#1B263B] mb-6 font-bold">
              ¿No sabes qué necesitas exactamente?
            </h2>
            <p className="text-[#1B263B]/80 mb-8 max-w-xl mx-auto">
              A veces necesitamos un funnel, a veces necesitamos creer que podemos vender. Agenda una sesión de diagnóstico gratuita de 15 min.
            </p>
            <button className="bg-[#1B263B] text-[#FFF1E6] px-8 py-4 rounded-full font-bold hover:bg-white hover:text-[#1B263B] transition-all shadow-lg">
              Solicitar Diagnóstico
            </button>
          </div>
          
          {/* Decoración */}
          <div className="absolute top-0 left-0 w-full h-full bg-white/10 rotate-12 scale-150 pointer-events-none"></div>
        </div>
      </div>

    </div>
  );
};

export default ServicesPage;