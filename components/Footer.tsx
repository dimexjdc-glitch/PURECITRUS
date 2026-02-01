
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 pt-32 pb-12 px-6 md:px-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-32">
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-2xl font-black tracking-tighter mb-6 uppercase">PureCitrus</h4>
            <p className="text-gray-500 text-lg font-light max-w-sm">
              Redefiniendo el concepto de frescura diaria para una generación que no acepta menos de lo mejor.
            </p>
          </div>
          
          <div className="space-y-6">
            <h5 className="font-black text-sm uppercase tracking-[0.2em] text-gray-400">Navegación</h5>
            <ul className="space-y-4 font-bold text-gray-800">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Términos de privacidad</a></li>
              <li><a href="#contacto" className="hover:text-orange-500 transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h5 className="font-black text-sm uppercase tracking-[0.2em] text-gray-400">Social</h5>
            <div className="flex gap-4">
              {['facebook', 'youtube', 'instagram', 'twitter'].map((social) => (
                <a key={social} href={`#${social}`} className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-orange-500 hover:border-orange-500 hover:text-white transition-all text-gray-400">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="text-gray-400 text-sm font-medium tracking-widest uppercase">
            Copyright © 2026. Todos los derechos reservados.
          </span>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-gray-400">
            <a href="#" className="hover:text-orange-500">Hecho en Valencia</a>
            <a href="#" className="hover:text-orange-500">PureCitrus Labs</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
