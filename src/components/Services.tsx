
import React from 'react';
import { SERVICES_DATA } from '../utils/constants';
import { SectionId, AppView } from '../types';

interface ServicesProps {
  onNavigate: (view: AppView) => void;
}

const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  return (
    <section className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-premium-accent mb-4">
            Nuestros Servicios
          </h2>
          <p className="font-serif text-4xl md:text-5xl font-bold text-premium-dark mb-6">
            Soluciones integrales de pintura
          </p>
          <div className="w-20 h-1 bg-premium-dark mx-auto mb-8" />
          <p className="max-w-2xl mx-auto text-gray-500 text-lg font-light leading-relaxed">
            Desde pequeños retoques hasta reformas completas de color. Nos encargamos de todo
            el proceso para que usted solo disfrute del resultado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'; // Hide if local image fails
                  }}
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
              </div>

              <div className="p-10">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-serif text-3xl font-bold text-premium-dark">
                    {service.title}
                  </h3>
                  <div className="w-10 h-px bg-gray-300 group-hover:w-16 group-hover:bg-premium-dark transition-all duration-300" />
                </div>

                <p className="text-gray-500 font-light leading-relaxed mb-8">
                  {service.description}
                </p>

                <button
                  onClick={() => onNavigate('ai-advisor')}
                  className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-premium-dark border-b border-premium-dark/20 pb-1 group-hover:border-premium-dark transition-colors"
                >
                  Saber más
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* AI Advisor CTA */}
        <div className="mt-24 bg-premium-dark p-8 md:p-16 rounded-sm shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-premium-accent/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-premium-accent/20 transition-colors duration-700" />

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center md:text-left">
              <div className="inline-flex items-center px-3 py-1 bg-premium-accent text-white text-[9px] font-bold uppercase tracking-widest mb-6">
                Estimación inmediata y gratuita
              </div>
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">
                ¿Cuánto costará tu proyecto? <br />
                <span className="text-premium-accent italic">Calcula tu presupuesto al instante</span>
              </h3>
              <p className="text-white/70 font-light leading-relaxed mb-0 text-lg">
                Responde tres preguntas y obtén un precio orientativo y el proceso de trabajo de Pinturas Fernández al instante.
              </p>
            </div>

            <button
              onClick={() => onNavigate('ai-advisor')}
              className="w-full md:w-auto px-12 py-6 bg-white text-premium-dark font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-premium-accent hover:text-white transition-all shadow-xl hover:-translate-y-1"
            >
              Calcular presupuesto
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
