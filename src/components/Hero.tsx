
import React from 'react';

interface HeroProps {
  onQuoteClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onQuoteClick }) => {
  return (
    <section className="relative h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/hero.jpg"
          alt="Pintor profesional trabajando"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <div className="inline-block px-4 py-1.5 mb-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-full">
          <span className="text-white text-[10px] font-bold tracking-[0.3em] uppercase">
            Especialistas en Pintura y Decoración
          </span>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-bold leading-tight mb-8">
          Resultados que <br className="hidden lg:block" /> elevan su <span className="italic text-premium-accent">hogar</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/90 font-light mb-12 leading-relaxed">
          Acabados impecables con materiales de primera calidad. Transformamos sus espacios con profesionalidad.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button
            onClick={onQuoteClick}
            className="w-full sm:w-auto px-12 py-5 bg-white text-premium-dark text-sm font-bold tracking-[0.2em] uppercase hover:bg-gray-100 transition-all shadow-2xl hover:scale-105"
          >
            Pedir Presupuesto Gratis
          </button>
          <a
            href="https://www.instagram.com/pinturasfernandez_/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-12 py-5 border-2 border-white/50 text-white text-sm font-bold tracking-[0.2em] uppercase hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm"
          >
            Ver Nuestros Trabajos
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-px h-12 bg-white/30 relative">
          <div className="absolute bottom-0 w-px h-6 bg-white" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
