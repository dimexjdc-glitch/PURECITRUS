
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 md:px-12 h-20 flex items-center justify-between ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-orange-100' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" />
          </svg>
        </div>
        <span className={`text-xl font-extrabold tracking-tighter ${isScrolled ? 'text-orange-600' : 'text-white'}`}>
          PURECITRUS
        </span>
      </div>

      <nav className="hidden md:flex gap-8 items-center">
        {['Inicio', 'Ingredientes', 'Nosotros', 'Contacto'].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`}
            className={`text-sm font-semibold hover:text-orange-500 transition-colors ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
          >
            {item}
          </a>
        ))}
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 active:scale-95">
          Comprar Ahora
        </button>
      </nav>

      <button className={`md:hidden p-2 ${isScrolled ? 'text-orange-600' : 'text-white'}`}>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </button>
    </header>
  );
};

export default Header;
