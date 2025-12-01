import React from 'react';
import { Check, Star, Zap } from 'lucide-react';

const Pricing = () => {
  
  // ---------------------------------------------------------
  // CONFIGURACIÓN DE PRODUCTOS (Aquí editarás en el futuro)
  // ---------------------------------------------------------
  const plans = [
    {
      id: 'starter',
      name: "Mentoría de Desbloqueo",
      price: "97",
      period: "/sesión",
      description: "Reprogramación mental y auditoría rápida de tu negocio.",
      features: [
        "1 hora de sesión por Zoom",
        "Auditoría de tu Instagram",
        "Grabación de la sesión",
        "Plantilla de Notion básica"
      ],
      cta: "Reservar Sesión",
      isPopular: false,
      // En el futuro, aquí pondrás tu link de pago:
      paymentLink: "#" 
    },
    {
      id: 'agency',
      name: "Pack Lanzamiento",
      price: "497",
      period: "/único",
      description: "Todo lo que necesitas para vender en digital sin complicaciones.",
      features: [
        "Landing Page (Diseño + Copy)",
        "Configuración de Pasarela de Pago",
        "Automatización de Email (Básica)",
        "3 Ediciones de Video (Reels)",
        "Ebook 'Mindset' de regalo"
      ],
      cta: "Quiero este Pack",
      isPopular: true, // Esto activa el diseño destacado
      paymentLink: "#"
    },
    {
      id: 'retainer',
      name: "Socio Digital (Mensual)",
      price: "997",
      period: "/mes",
      description: "Nos convertimos en tu equipo de marketing y tecnología.",
      features: [
        "Gestión de Redes (CM)",
        "Edición de video ilimitada",
        "Gestión de Funnels Completa",
        "Consultoría Semanal",
        "Soporte por WhatsApp VIP"
      ],
      cta: "Aplicar ahora",
      isPopular: false,
      paymentLink: "#" // Para servicios caros, a veces es mejor un link a WhatsApp
    }
  ];

  // Función placeholder para manejar el click
  const handlePurchase = (planName) => {
    console.log(`Iniciando proceso de pago para: ${planName}`);
    // Aquí integraremos la lógica de Stripe/PayPal más adelante
    alert(`Próximamente: Redirigiendo a pasarela segura para ${planName}`);
  };

  return (
    <section className="py-24 px-6 bg-[#1B263B] relative overflow-hidden">
      
      {/* Decoración de fondo (Círculos difuminados) */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F4A261]/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#FBC4AB]/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Encabezado */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif-display text-4xl md:text-5xl text-[#FFF1E6]">
            Invierte en tu Expansión
          </h2>
          <p className="text-[#FFF1E6]/70 max-w-2xl mx-auto font-light">
            Elige el vehículo que necesitas ahora mismo. Desde un desbloqueo mental hasta la maquinaria completa.
          </p>
        </div>

        {/* Grid de Precios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan) => (
            <div 
              key={plan.id}
              className={`relative flex flex-col p-8 rounded-[30px] transition-all duration-300 hover:transform hover:-translate-y-2 
                ${plan.isPopular 
                  ? 'bg-[#FFF1E6] text-[#1B263B] shadow-2xl scale-105 border-4 border-[#F4A261] z-10' 
                  : 'bg-[#1B263B]/50 border border-[#FFF1E6]/20 text-[#FFF1E6] backdrop-blur-sm'
                }`}
            >
              
              {/* Etiqueta "Más Popular" (Estilo casero) */}
              {plan.isPopular && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#F4A261] text-[#1B263B] px-4 py-1 rounded-full text-sm font-bold font-handwritten tracking-wide shadow-md rotate-2 inline-block">
                    Recomendado ★
                  </span>
                </div>
              )}

              {/* Título y Precio */}
              <div className="mb-6">
                <h3 className={`font-bold text-xl mb-2 ${plan.isPopular ? 'text-[#1B263B]' : 'text-[#FBC4AB]'}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="font-serif-display text-4xl font-bold">
                    ${plan.price}
                  </span>
                  <span className="text-sm opacity-70">{plan.period}</span>
                </div>
                <p className={`mt-4 text-sm leading-relaxed ${plan.isPopular ? 'text-gray-600' : 'text-gray-400'}`}>
                  {plan.description}
                </p>
              </div>

              {/* Separador */}
              <div className={`h-px w-full mb-6 ${plan.isPopular ? 'bg-gray-200' : 'bg-[#FFF1E6]/10'}`}></div>

              {/* Lista de Características */}
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm">
                    <Check 
                      size={18} 
                      className={`mt-0.5 flex-shrink-0 ${plan.isPopular ? 'text-[#F4A261]' : 'text-[#FBC4AB]'}`} 
                    />
                    <span className="opacity-90">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Botón CTA (Acción) */}
              <button
                onClick={() => handlePurchase(plan.name)}
                className={`w-full py-4 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 group
                  ${plan.isPopular 
                    ? 'bg-[#1B263B] text-white hover:bg-[#2C3E50]' 
                    : 'bg-[#FBC4AB] text-[#1B263B] hover:bg-[#F4A261]'
                  }`}
              >
                {plan.cta}
                <Zap size={18} className={`transition-transform group-hover:scale-110 ${plan.isPopular ? 'fill-yellow-400 text-yellow-400' : ''}`} />
              </button>
              
              {/* Sellos de confianza (Visual) */}
              <div className="mt-4 flex justify-center gap-2 opacity-50">
                {/* Aquí pondremos iconos de tarjetas en el futuro */}
                <span className="text-[10px] uppercase tracking-wider">Pago Seguro SSL</span>
              </div>

            </div>
          ))}
        </div>
        
        {/* Nota al pie */}
        <div className="mt-16 text-center">
            <p className="text-[#FFF1E6]/60 font-handwritten text-xl">
                ¿Necesitas algo a medida? <a href="#contacto" className="text-[#FBC4AB] underline decoration-wavy hover:text-white transition-colors">Hablemos por WhatsApp</a>
            </p>
        </div>

      </div>
    </section>
  );
};

export default Pricing;