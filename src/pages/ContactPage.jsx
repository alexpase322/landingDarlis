import React, { useState } from 'react';
import { Mail, MapPin, Send, Instagram, ArrowRight, MessageCircle } from 'lucide-react';

const ContactPage = () => {
  // Estado para manejar los datos del formulario
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí conectaremos EmailJS o Formspree más adelante
    alert("¡Gracias por escribir! (Simulación de envío)");
    console.log(formData);
  };

  return (
    <div className="min-h-screen bg-[#F5E6D3] pt-32 pb-20 px-6 relative overflow-hidden">
      
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-[#FBC4AB]/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#F4A261]/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Columna Izquierda: Información e Inspiración */}
        <div className="space-y-8">
          <div>
            <span className="font-handwritten text-3xl text-[#F4A261] block mb-2 -rotate-2">
              ¿Lista para el cambio?
            </span>
            <h1 className="font-serif-display text-5xl md:text-6xl text-[#1B263B] font-bold leading-tight">
              Hablemos de tu <br/> Próximo Nivel.
            </h1>
          </div>
          
          <p className="text-[#1B263B]/80 text-lg leading-relaxed max-w-md">
            Ya sea que necesites una reprogramación mental, una automatización compleja o simplemente no sepas por dónde empezar. Estoy aquí para escucharte.
          </p>

          <div className="space-y-6 pt-4">
            <ContactItem 
              icon={<Mail />} 
              title="Escríbeme" 
              text="hola@tuagencia.com" 
              subtext="Respondo en menos de 24h"
            />
            <ContactItem 
              icon={<MapPin />} 
              title="Base de Operaciones" 
              text="Digital Nomad / Colombia" 
              subtext="Trabajamos con clientes de todo el mundo"
            />
          </div>

          {/* Redes Sociales */}
          <div className="pt-8 border-t border-[#1B263B]/10">
            <p className="text-sm font-bold text-[#1B263B] uppercase tracking-widest mb-4">Sígueme en el día a día</p>
            <div className="flex gap-4">
              <SocialLink icon={<Instagram size={20}/>} label="@tuagencia" />
              {/* Agrega más redes si gustas */}
            </div>
          </div>
        </div>

        {/* Columna Derecha: Formulario */}
        <div className="bg-[#FFF1E6] p-8 md:p-12 rounded-[40px] shadow-xl border border-[#FFF1E6] relative">
          
          {/* Detalle visual "Washi Tape" */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-[#F4A261]/50 rotate-2 z-20"></div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Campo Nombre */}
            <div>
              <label className="block text-sm font-bold text-[#1B263B] mb-2 uppercase tracking-wide">Nombre</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Tu nombre o el de tu marca"
                className="w-full bg-[#F5E6D3]/30 border border-[#1B263B]/10 rounded-xl px-4 py-3 text-[#1B263B] focus:outline-none focus:border-[#F4A261] focus:bg-white transition-all"
                required
              />
            </div>

            {/* Campo Email */}
            <div>
              <label className="block text-sm font-bold text-[#1B263B] mb-2 uppercase tracking-wide">Email</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="hola@tuempresa.com"
                className="w-full bg-[#F5E6D3]/30 border border-[#1B263B]/10 rounded-xl px-4 py-3 text-[#1B263B] focus:outline-none focus:border-[#F4A261] focus:bg-white transition-all"
                required
              />
            </div>

            {/* Campo Selección de Servicio */}
            <div>
              <label className="block text-sm font-bold text-[#1B263B] mb-2 uppercase tracking-wide">¿En qué te ayudo?</label>
              <select 
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-[#F5E6D3]/30 border border-[#1B263B]/10 rounded-xl px-4 py-3 text-[#1B263B] focus:outline-none focus:border-[#F4A261] focus:bg-white transition-all appearance-none cursor-pointer"
              >
                <option value="" disabled>Selecciona una opción...</option>
                <option value="mentoria">Mentoría 1 a 1</option>
                <option value="pack">Pack Lanzamiento</option>
                <option value="servicios">Servicios Puntuales (Edición, Notion, etc.)</option>
                <option value="otro">Solo quiero saludar / Duda</option>
              </select>
            </div>

            {/* Campo Mensaje */}
            <div>
              <label className="block text-sm font-bold text-[#1B263B] mb-2 uppercase tracking-wide">Cuéntame más</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                placeholder="¿Cuál es tu mayor reto ahora mismo?"
                className="w-full bg-[#F5E6D3]/30 border border-[#1B263B]/10 rounded-xl px-4 py-3 text-[#1B263B] focus:outline-none focus:border-[#F4A261] focus:bg-white transition-all resize-none"
                required
              ></textarea>
            </div>

            <button type="submit" className="w-full bg-[#1B263B] text-[#FFF1E6] py-4 rounded-xl font-bold text-lg hover:bg-[#2C3E50] transition-colors shadow-lg flex items-center justify-center gap-2 group">
              Enviar Mensaje
              <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
            
            <p className="text-center text-xs text-[#1B263B]/50 mt-4">
              Tus datos están seguros. Odio el spam tanto como tú.
            </p>

          </form>
        </div>

      </div>

      {/* Botón Flotante de WhatsApp */}
      <a 
        href="https://wa.me/573000000000" // Reemplaza con tu número
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 flex items-center gap-2 group"
      >
        <MessageCircle size={28} />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-bold">
          ¡Escríbeme al WhatsApp!
        </span>
      </a>

    </div>
  );
};

// Componentes auxiliares para limpieza
const ContactItem = ({ icon, title, text, subtext }) => (
  <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#FFF1E6]/50 border border-[#1B263B]/5 hover:bg-[#FFF1E6] transition-colors">
    <div className="bg-[#1B263B] text-[#F4A261] p-3 rounded-xl">
      {icon}
    </div>
    <div>
      <h3 className="font-bold text-[#1B263B] text-lg">{title}</h3>
      <p className="text-[#1B263B] font-medium">{text}</p>
      <p className="text-sm text-[#1B263B]/60 italic">{subtext}</p>
    </div>
  </div>
);

const SocialLink = ({ icon, label }) => (
  <a href="#" className="flex items-center gap-2 px-4 py-2 bg-[#1B263B]/5 rounded-full hover:bg-[#1B263B] hover:text-[#F4A261] transition-all text-[#1B263B]">
    {icon}
    <span className="font-semibold text-sm">{label}</span>
  </a>
);

export default ContactPage;