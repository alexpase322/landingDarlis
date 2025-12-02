import React from 'react';
import { Quote, Star } from 'lucide-react';

const Testimonial = () => {
  const reviews = [
    {
      id: 1,
      name: "Sofía M.",
      role: "Dueña de Ecommerce",
      text: "Nunca creí que mi desorden financiero tenía que ver con mi mentalidad. Después de la mentoría, no solo organicé mis números en Notion, sino que tripliqué mis ventas.",
      service: "Mentoría + Finanzas"
    },
    {
      id: 2,
      name: "Carlos D.",
      role: "Content Creator",
      text: "La edición de video que hacen es otro nivel. Minimalista pero retiene la atención. Mi cuenta pasó de 2k a 15k en dos meses gracias a sus estrategias.",
      service: "Edición CapCut"
    },
    {
      id: 3,
      name: "Ana P.",
      role: "Terapeuta Holística",
      text: "Me daba terror la tecnología. Me crearon el funnel, la pasarela de pago y me enseñaron a usar la IA. Ahora mi negocio funciona solo mientras atiendo pacientes.",
      service: "Pack Lanzamiento"
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#FFF1E6]">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
          <span className="font-handwritten text-3xl text-[#F4A261] block mb-2">Love Notes</span>
          <h2 className="font-serif-display text-4xl text-[#1B263B]">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-tr-[50px] rounded-bl-[50px] shadow-lg border border-[#FBC4AB]/30 relative hover:transform hover:-translate-y-2 transition-transform duration-300">
              <Quote className="text-[#F4A261] mb-4 opacity-50" size={40} />
              
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#F4A261" className="text-[#F4A261]" />
                ))}
              </div>

              <p className="text-[#1B263B]/80 italic mb-6 leading-relaxed">
                "{review.text}"
              </p>

              <div className="flex items-center gap-4 border-t border-gray-100 pt-4">
                <div className="w-10 h-10 rounded-full bg-[#1B263B] text-[#FFF1E6] flex items-center justify-center font-bold font-serif-display">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-[#1B263B] text-sm">{review.name}</h4>
                  <p className="text-xs text-[#F4A261] uppercase tracking-wider">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonial;