import React from 'react';

const MentorshipPage = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto text-center">
      <span className="font-handwritten text-3xl text-[#F4A261]">1 a 1 contigo</span>
      <h1 className="font-serif-display text-5xl md:text-6xl text-[#1B263B] mb-8 mt-2">
        Mentoría "Desbloqueo Total"
      </h1>
      <p className="text-lg text-[#1B263B]/80 mb-12 leading-relaxed">
        No es solo estrategia. Es sentarnos tú y yo a ver por qué tu negocio no escala. 
        Analizamos tus bloqueos mentales, limpiamos tus finanzas y te doy el paso a paso técnico.
      </p>
      
      <div className="bg-[#FFF1E6] p-8 rounded-3xl mb-12 text-left">
        <h3 className="font-bold text-xl mb-4 text-[#1B263B]">¿Qué incluye?</h3>
        <ul className="space-y-3 text-[#1B263B]/80">
          <li>✨ 4 Sesiones de 90 minutos por Zoom</li>
          <li>✨ Auditoría completa de tu ecosistema digital</li>
          <li>✨ Acceso a mi WhatsApp personal por 30 días</li>
          <li>✨ Grabaciones y plan de acción en Notion</li>
        </ul>
      </div>

      <button className="bg-[#F4A261] text-white text-xl px-10 py-4 rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all font-bold">
        Aplicar a la Mentoría
      </button>
    </div>
  );
};

export default MentorshipPage;