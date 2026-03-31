
import React, { useState, useEffect } from 'react';
import { AppView } from '../types';

interface CookieBannerProps {
  onNavigate: (view: AppView) => void;
}

const COOKIE_KEY = 'cookie_consent';

const CookieBanner: React.FC<CookieBannerProps> = ({ onNavigate }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_KEY);
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem(COOKIE_KEY, 'accepted');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-premium-dark text-white px-4 py-4 md:py-3 shadow-2xl animate-slide-up">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
        <p className="text-xs text-white/70 flex-1 leading-relaxed">
          Usamos una cookie técnica para recordar que has aceptado este aviso. No utilizamos cookies de publicidad ni analítica.{' '}
          <button
            onClick={() => onNavigate('cookies')}
            className="underline hover:text-premium-accent transition-colors"
          >
            Más información
          </button>
        </p>
        <button
          onClick={accept}
          className="shrink-0 bg-premium-accent text-white text-xs font-semibold uppercase tracking-widest px-5 py-2 hover:opacity-90 transition-opacity"
        >
          Aceptar
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
