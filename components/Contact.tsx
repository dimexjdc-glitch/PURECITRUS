
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contacto" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-orange-600 font-bold tracking-widest uppercase text-sm mb-4">Hablemos</h2>
          <p className="text-4xl md:text-5xl font-black text-gray-900 mb-8">
            ¿Quieres vender <span className="text-orange-500">PureCitrus</span> en tu local?
          </p>
          <p className="text-gray-600 text-lg font-light mb-12 max-w-lg">
            Si eres dueño de un restaurante, café o gimnasio, tenemos planes exclusivos para distribuidores. Únete a la revolución de lo natural.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <span className="text-gray-700 font-medium">hola@purecitrus.com</span>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <span className="text-gray-700 font-medium">Valencia, España</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
          
          <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Nombre Completo</label>
                <input 
                  type="text" 
                  placeholder="Juan Pérez" 
                  className="w-full bg-gray-50 border-0 rounded-xl px-5 py-4 focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Correo Electrónico</label>
                <input 
                  type="email" 
                  placeholder="juan@ejemplo.com" 
                  className="w-full bg-gray-50 border-0 rounded-xl px-5 py-4 focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase">Tu Mensaje</label>
              <textarea 
                rows={4} 
                placeholder="Hola, me gustaría recibir información sobre..." 
                className="w-full bg-gray-50 border-0 rounded-xl px-5 py-4 focus:ring-2 focus:ring-orange-500 outline-none transition-all resize-none"
              ></textarea>
            </div>

            <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-5 rounded-xl shadow-lg shadow-orange-600/20 transform hover:-translate-y-1 active:scale-95 transition-all">
              ENVIAR MENSAJE
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
