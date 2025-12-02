import React from 'react';
import { Download, PlayCircle, FileText } from 'lucide-react';

const ResourcesPage = () => {
  const resources = [
    { type: 'Ebook', title: 'Manual de Reprogramación', icon: <FileText/>, btn: 'Descargar PDF' },
    { type: 'Notion', title: 'Plantilla Finanzas Personales', icon: <Download/>, btn: 'Duplicar' },
    { type: 'Video', title: 'Clase: IA para Creativos', icon: <PlayCircle/>, btn: 'Ver Clase' },
  ];

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <h1 className="font-serif-display text-5xl text-[#1B263B] mb-6 text-center">Biblioteca de Recursos</h1>
      <p className="text-center text-[#1B263B]/70 mb-16 max-w-2xl mx-auto">
        Herramientas gratuitas que he creado para ayudarte a empezar tu transformación digital y mental.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {resources.map((res, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-md border border-[#FBC4AB]/20 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-[#F5E6D3] rounded-full flex items-center justify-center text-[#F4A261] mb-4">
              {res.icon}
            </div>
            <h3 className="font-bold text-xl text-[#1B263B] mb-2">{res.title}</h3>
            <span className="text-xs uppercase tracking-widest text-gray-400 mb-6">{res.type}</span>
            <button className="w-full border-2 border-[#1B263B] text-[#1B263B] py-2 rounded-lg hover:bg-[#1B263B] hover:text-[#FFF1E6] transition-all font-medium">
              {res.btn}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResourcesPage;