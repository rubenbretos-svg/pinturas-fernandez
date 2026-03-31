
import React from 'react';
import { AppView } from '../types';

interface FooterProps {
  onNavigate?: (view: AppView) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-premium-dark text-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-16">
          {/* Brand - Updated Logo */}
          <div className="space-y-8 flex flex-col items-center">
            <div
              onClick={() => onNavigate?.('landing')}
              className="h-24 w-24 overflow-hidden rounded-sm bg-white p-2 flex items-center justify-center cursor-pointer border border-white/10 hover:border-premium-accent transition-all hover:scale-105 shadow-2xl"
            >
              <img
                src="/logo.png"
                alt="Logo Juan Fernández"
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://api.dicebear.com/7.x/initials/svg?seed=JF&backgroundColor=ffffff&textColor=000000";
                }}
              />
            </div>
            <div className="space-y-3">
              <h3 className="font-serif text-3xl font-bold tracking-widest uppercase text-white">JUAN FERNÁNDEZ</h3>
              <p className="text-[9px] font-bold tracking-[0.6em] uppercase text-premium-accent opacity-80">
                Pintura y Decoración
              </p>
            </div>
          </div>

          <div className="h-px w-24 bg-white/10" />

          {/* Contact Direct - Updated with the provided numbers and email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-2xl">
            <div className="space-y-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">Teléfonos</p>
              <div className="flex flex-col space-y-2">
                <a href="tel:+34699974173" className="text-xl font-medium tracking-tight hover:text-premium-accent transition-colors">699 974 173</a>
                <a href="tel:+34606164793" className="text-xl font-medium tracking-tight hover:text-premium-accent transition-colors">606 164 793</a>
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">Consultas</p>
              <a href="mailto:pintorjaca00@gmail.com" className="text-xl font-medium tracking-tight hover:text-premium-accent transition-colors">pintorjaca00@gmail.com</a>
            </div>
          </div>

          {/* Copyright & Social */}
          <div className="pt-16 border-t border-white/5 w-full flex flex-col md:flex-row items-center justify-between gap-8">
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/20">
              © 2026 Juan Fernández • Pinturas y decoración
            </p>
            <div className="flex items-center gap-6">
              <a
                href="https://www.instagram.com/pinturasfernandez_/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Legal links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <button
              onClick={() => onNavigate?.('aviso-legal')}
              className="text-[9px] uppercase tracking-widest text-white/20 hover:text-white/50 transition-colors"
            >
              Aviso Legal
            </button>
            <button
              onClick={() => onNavigate?.('privacidad')}
              className="text-[9px] uppercase tracking-widest text-white/20 hover:text-white/50 transition-colors"
            >
              Política de Privacidad
            </button>
            <button
              onClick={() => onNavigate?.('cookies')}
              className="text-[9px] uppercase tracking-widest text-white/20 hover:text-white/50 transition-colors"
            >
              Política de Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
