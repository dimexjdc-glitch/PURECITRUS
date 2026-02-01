
import React, { useRef, useEffect } from 'react';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const start = container.offsetTop;
      const height = container.offsetHeight;
      const viewportHeight = window.innerHeight;

      const totalScrollable = height - viewportHeight;
      let progress = (scrollY - start) / totalScrollable;
      progress = Math.max(0, Math.min(1, progress));

      if (video.duration) {
        requestAnimationFrame(() => {
          video.currentTime = progress * video.duration;
        });
      }

      // Animación de opacidad para el título central
      const title = document.getElementById('hero-main-title');
      if (title) {
        const opacity = 1 - (progress * 4); // Desaparece rápido al inicio
        title.style.opacity = Math.max(0, opacity).toString();
        title.style.transform = `scale(${1 + progress * 0.2}) translateY(-${progress * 50}px)`;
      }
    };

    video.addEventListener('loadedmetadata', handleScroll);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      video.removeEventListener('loadedmetadata', handleScroll);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-[400vh] bg-black"
    >
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        {/* Overlay para profundidad visual */}
        <div className="absolute inset-0 z-10 bg-black/20 pointer-events-none" />
        
        <video
          ref={videoRef}
          className="w-full h-full object-cover grayscale-[10%] contrast-110"
          playsInline
          muted
          preload="auto"
          src="https://res.cloudinary.com/dwpe5fudt/video/upload/v1/video_jugo_03_jqdzmz.mp4"
        />
        
        {/* Contenido Hero */}
        <div id="hero-main-title" className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 transition-all duration-300">
          <h1 className="text-white text-6xl md:text-[10rem] font-black tracking-tighter leading-none mb-6 drop-shadow-2xl">
            PURE<span className="text-orange-500">CITRUS</span>
          </h1>
          <p className="text-white text-sm md:text-xl font-bold tracking-[0.6em] uppercase opacity-80">
            Prensado en frío • 100% Orgánico
          </p>
        </div>

        {/* Indicador de Scroll */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20">
          <div className="flex flex-col items-center gap-4">
            <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.4em]">Scroll para ver la magia</span>
            <div className="w-px h-20 bg-gradient-to-b from-orange-500 to-transparent relative">
              <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
