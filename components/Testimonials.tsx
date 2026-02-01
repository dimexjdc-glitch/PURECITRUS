
import React from 'react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Sofía Martínez",
      role: "Atleta Profesional",
      quote: "No hay mejor forma de hidratarme después de entrenar. El sabor a naranja es genuino, nada parecido a los jugos industriales comunes.",
      avatar: "https://picsum.photos/id/64/100/100"
    },
    {
      name: "Carlos Ruiz",
      role: "Chef Gastronómico",
      quote: "La calidad de la pulpa es sorprendente. Lo uso en mis recetas de autor para añadir ese toque cítrico premium que mis clientes exigen.",
      avatar: "https://picsum.photos/id/91/100/100"
    },
    {
      name: "Elena Gómez",
      role: "Madre de familia",
      quote: "A mis hijos les encanta y yo estoy tranquila sabiendo que es 100% natural. PureCitrus se ha vuelto un básico en nuestro desayuno.",
      avatar: "https://picsum.photos/id/65/100/100"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div className="space-y-4">
            <h2 className="text-orange-600 font-bold tracking-widest uppercase text-sm">Lo que dicen</h2>
            <p className="text-4xl md:text-5xl font-black text-gray-900">Confianza Natural</p>
          </div>
          <button className="text-orange-600 font-bold flex items-center gap-2 group">
            Ver todas las reseñas 
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
              <div className="mb-8">
                <div className="flex text-orange-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 italic font-light leading-relaxed">
                  "{t.quote}"
                </p>
              </div>
              <div className="flex items-center gap-4 border-t border-gray-50 pt-6">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-orange-100" />
                <div>
                  <h4 className="font-bold text-gray-900 leading-tight">{t.name}</h4>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
