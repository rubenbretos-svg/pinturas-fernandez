
import React, { useState } from 'react';
import { SectionId, AppView } from '../types';

interface HeaderProps {
  activeSection: SectionId;
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

const Header: React.FC<HeaderProps> = ({ activeSection, currentView, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { id: SectionId.Home, label: 'Inicio', view: 'landing' as AppView },
    { id: SectionId.Services, label: 'Servicios', view: 'landing' as AppView },
    { id: SectionId.AIAdvisor, label: 'Presupuesto Estimado', view: 'ai-advisor' as AppView },
    { id: SectionId.Contact, label: 'Contacto', view: 'landing' as AppView },
  ];

  const handleLinkClick = (view: AppView, id: string) => {
    setIsMenuOpen(false);
    onNavigate(view);
    if (view === 'landing') {
      setTimeout(() => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 h-24 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Brand Logo - Updated for the vertical logo.png */}
        <div
          onClick={() => onNavigate('landing')}
          className="flex items-center space-x-4 cursor-pointer group h-full py-2"
        >
          <div className="h-full w-20 flex items-center justify-center transition-transform group-hover:scale-105">
            <img
              src="/logo.png"
              alt="Juan Fernández Pintura y Decoración"
              className="max-h-full max-w-full object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "https://api.dicebear.com/7.x/initials/svg?seed=JF&backgroundColor=ffffff&textColor=000000";
              }}
            />
          </div>
          <div className="hidden sm:flex flex-col border-l border-gray-100 pl-4">
            <span className="font-serif text-lg font-bold tracking-tight text-premium-dark leading-none">
              JUAN FERNÁNDEZ
            </span>
            <span className="text-[0.55rem] tracking-[0.3em] uppercase font-bold mt-1.5 text-premium-accent">
              Pintura y Decoración
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.view, link.id)}
              className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-colors duration-200 border-b-2 py-1 ${activeSection === link.id && currentView === 'landing'
                ? 'text-premium-dark border-premium-dark'
                : 'text-gray-400 border-transparent hover:text-premium-dark'
                }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => onNavigate('quote')}
            className={`px-8 py-3 text-[10px] font-bold tracking-[0.2em] uppercase transition-all shadow-md hover:shadow-xl ${currentView === 'quote'
              ? 'bg-premium-accent text-white'
              : 'bg-premium-dark text-white hover:bg-black'
              }`}
          >
            Presupuesto Detallado
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-premium-dark focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 absolute w-full left-0 animate-fade-in-down shadow-xl">
          <div className="px-4 pt-4 pb-8 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.view, link.id)}
                className={`block w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-widest ${activeSection === link.id && currentView === 'landing' ? 'text-premium-dark' : 'text-gray-400'
                  }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => { setIsMenuOpen(false); onNavigate('quote'); }}
              className="block w-full text-center px-4 py-5 bg-premium-dark text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-sm"
            >
              Presupuesto Detallado
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
