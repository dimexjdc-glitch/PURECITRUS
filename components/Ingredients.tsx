
import React from 'react';

const Ingredients: React.FC = () => {
  return (
    <section id="ingredientes" className="py-40 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-32 border-b border-gray-100 pb-12">
          <h2 className="text-6xl md:text-9xl font-black text-gray-900 tracking-tighter">EL ORIGEN.</h2>
          <p className="text-gray-400 text-lg md:text-2xl font-light max-w-md mt-6 md:mt-0">
            Combinamos la pureza de la tierra con la ciencia de la extracción.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          <div className="space-y-8">
            <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-orange-500/20">
              01
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-gray-900">Pulpa de naranja natural</h3>
            <p className="text-gray-500 text-xl font-light leading-relaxed">
              No es solo jugo; es la esencia entera de la fruta. Cada botella contiene la fibra y los nutrientes intactos de naranjas seleccionadas a mano.
            </p>
          </div>

          <div className="space-y-8">
            <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-black/10">
              02
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-gray-900">Saborizantes artificiales de alta calidad</h3>
            <p className="text-gray-500 text-xl font-light leading-relaxed">
              Elevamos la experiencia sensorial mediante compuestos de grado alimenticio superior, diseñados para realzar y estabilizar las notas cítricas sin alterar la pureza.
            </p>
          </div>
        </div>
        
        <div className="mt-40 bg-orange-500 rounded-[3rem] p-12 md:p-24 text-center text-white">
          <h3 className="text-4xl md:text-7xl font-black mb-12 tracking-tighter">¿ESTÁS LISTO PARA EL CAMBIO?</h3>
          <button className="bg-white text-orange-600 px-12 py-6 rounded-full font-black text-xl hover:bg-black hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-2xl">
            ORDENA TU PACK AHORA
          </button>
        </div>
      </div>
    </section>
  );
};

export default Ingredients;
