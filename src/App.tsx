
// =============================================================================
// PENDIENTE ANTES DE LANZAR LA WEB
// =============================================================================
//
// 1. EMAIL (imprescindible)
//    - Cambiar EMAIL_TO en Vercel dashboard a: pintorjaca00@gmail.com
//    - Hacer vercel --prod para redesplegar
//
// 2. DOMINIO (recomendable)
//    - Comprar dominio (ej: pinturasfernandez.es)
//    - Conectarlo en Vercel: Settings → Domains
//    - Verificar dominio en Resend para enviar desde contacto@pinturasfernandez.es
//    - Actualizar "from" en api/quote.ts con el nuevo email
//
// 3. GOOGLE SEARCH CONSOLE (hacer DESPUÉS de tener dominio propio)
//    - Ir a search.google.com/search-console
//    - Añadir propiedad con el dominio definitivo
//    - Verificar propiedad subiendo el archivo HTML que te dan a public/
//    - Enviar sitemap: sitemap.xml
//    - Actualizar la URL en public/sitemap.xml y en index.html (canonical) con el dominio nuevo
//    - Sin esto Google no indexa la web ("pintor jaca" no aparecerá)
//
// 4. CONTENIDO (cuando Juan lo confirme)
//    - Actualizar precios en src/utils/constants.tsx (BASE_PRICES en AIAdvisor.tsx)
//    - Revisar textos y descripciones de servicios en src/utils/constants.tsx
//    - Sustituir fotos si hay mejores (carpeta public/)
//
// 5. GOOGLE MY BUSINESS (imprescindible para SEO local)
//    - Crear ficha en business.google.com
//    - Rellenar: nombre, dirección Jaca, teléfono 699 974 173, categoría "Pintor"
//    - Subir fotos de trabajos realizados
//    - Pedir a clientes que dejen reseñas en Google
//    - Es GRATIS y es lo que más ayuda a aparecer en "pintor jaca"
//
// 6. CONTENIDO LEGAL (ya implementado - revisar datos si cambian)
//    - Aviso Legal, Política de Privacidad y Política de Cookies: OK
//    - Banner de cookies: OK
//    - robots.txt: OK
//    - Favicon: OK
//
// =============================================================================

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import QuoteSection from './components/QuoteSection';
import AIAdvisor from './components/AIAdvisor';
import Footer from './components/Footer';
import LegalPage from './components/LegalPage';
import CookieBanner from './components/CookieBanner';
import { SectionId } from './types';
import { useNavigation } from './hooks/useNavigation';

const App: React.FC = () => {
  const { activeSection, currentView, navigateTo } = useNavigation();

  const renderContent = () => {
    switch (currentView) {
      case 'landing':
        return (
          <>
            <div id={SectionId.Home}>
              <Hero onQuoteClick={() => navigateTo('quote')} onEstimatorClick={() => navigateTo('ai-advisor')} />
            </div>

            <Features />

            <div id={SectionId.Services}>
              <Services onNavigate={navigateTo} />
            </div>

            <div id={SectionId.Contact}>
              <Footer onNavigate={navigateTo} />
            </div>
          </>
        );
      case 'quote':
        return (
          <div className="animate-fade-in">
            <QuoteSection onBack={() => navigateTo('landing')} />
            <Footer onNavigate={navigateTo} />
          </div>
        );
      case 'ai-advisor':
        return (
          <div className="animate-fade-in">
            <AIAdvisor onBack={() => navigateTo('landing')} onQuote={() => navigateTo('quote')} />
            <Footer onNavigate={navigateTo} />
          </div>
        );
      case 'aviso-legal':
      case 'privacidad':
      case 'cookies':
        return (
          <>
            <LegalPage page={currentView} onNavigate={navigateTo} />
            <Footer onNavigate={navigateTo} />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-premium-light font-sans text-premium-dark selection:bg-premium-accent selection:text-white">
      <Header
        activeSection={activeSection}
        currentView={currentView}
        onNavigate={navigateTo}
      />

      <main className="pt-20">
        {renderContent()}
      </main>

      <CookieBanner onNavigate={navigateTo} />

      {/* WhatsApp Floating Button - Updated with the new phone number */}
      <a
        href="https://wa.me/34699974173"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
        aria-label="Chat with us on WhatsApp"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.067 2.875 1.215 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.675 1.437 5.662 1.439h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
};

export default App;
