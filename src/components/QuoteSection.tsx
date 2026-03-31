
import React, { useState } from 'react';

interface QuoteSectionProps {
  onBack: () => void;
}

const QuoteSection: React.FC<QuoteSectionProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interests: [] as string[],
    details: '',
    _trap: '' // honeypot: los bots lo rellenan, los humanos no lo ven
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleCheckbox = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Si el campo honeypot tiene contenido, es un bot — simular éxito sin enviar
    if (formData._trap) {
      setStatus('success');
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!response.ok) throw new Error('Error en el servidor');
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', interests: [], details: '', _trap: '' });
    } catch {
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen pt-12 pb-32 bg-premium-light relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Navigation Back */}
        <button
          onClick={onBack}
          className="group mb-12 flex items-center text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 hover:text-premium-dark transition-colors"
        >
          <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
          Volver a la web principal
        </button>

        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center h-32 w-full mb-8 overflow-hidden bg-transparent">
            {/* Logo oficial */}
            <img
              src="/logo.jpg"
              alt="Logo Juan Fernández"
              className="h-full w-auto object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "https://api.dicebear.com/7.x/initials/svg?seed=JF&backgroundColor=ffffff&textColor=000000";
              }}
            />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-premium-dark mb-4">
            Presupuesto Personalizado
          </h2>
          <p className="text-xs font-bold tracking-[0.4em] uppercase text-premium-accent">
            Atención exclusiva para tus proyectos
          </p>
        </div>

        {status === 'success' ? (
          <div className="text-center py-24 bg-white rounded-sm border border-gray-100 shadow-2xl animate-scale-up">
            <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-premium-dark mb-4 uppercase tracking-widest">¡Enviado con éxito!</h3>
            <p className="text-gray-500 max-w-sm mx-auto mb-12 font-light">Su solicitud ha sido recibida. Nos pondremos en contacto con usted en breve.</p>
            <button
              onClick={onBack}
              className="bg-premium-dark text-white px-12 py-5 font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-black transition-all shadow-lg hover:shadow-2xl"
            >
              Volver al inicio
            </button>
          </div>
        ) : (
          <div className="bg-white p-8 md:p-16 shadow-2xl border border-gray-50">
            {status === 'error' && (
              <div className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 text-sm text-center">
                Ha ocurrido un error al enviar la solicitud. Por favor, inténtelo de nuevo o contáctenos por teléfono.
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-12">
              {/* Honeypot: oculto para humanos, los bots lo rellenan */}
              <div style={{ display: 'none' }} aria-hidden="true">
                <input
                  type="text"
                  name="_trap"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData._trap}
                  onChange={e => setFormData({ ...formData, _trap: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Nombre Completo</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: David Cabrera"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border-0 border-b-2 border-gray-100 focus:ring-0 focus:border-premium-accent py-4 px-0 text-premium-dark placeholder-gray-200 transition-colors text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Correo Electrónico</label>
                  <input
                    type="email"
                    required
                    placeholder="david@email.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full border-0 border-b-2 border-gray-100 focus:ring-0 focus:border-premium-accent py-4 px-0 text-premium-dark placeholder-gray-200 transition-colors text-lg"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Teléfono</label>
                <input
                  type="tel"
                  required
                  placeholder="+34 600 000 000"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full border-0 border-b-2 border-gray-100 focus:ring-0 focus:border-premium-accent py-4 px-0 text-premium-dark placeholder-gray-200 transition-colors text-lg"
                />
              </div>

              <div className="space-y-6 pt-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">¿Qué servicio necesita?</label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {['Pintura Interior', 'Exterior', 'Alisado', 'Lacados', 'Otros'].map(item => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleCheckbox(item)}
                      className={`py-4 px-1 text-[9px] font-bold uppercase tracking-[0.2em] border transition-all ${formData.interests.includes(item)
                        ? 'bg-premium-dark text-white border-premium-dark shadow-lg'
                        : 'bg-white text-gray-400 border-gray-100 hover:border-gray-200'
                        }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6 pt-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Detalles del Proyecto</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Explíquenos brevemente su idea..."
                  value={formData.details}
                  onChange={e => setFormData({ ...formData, details: e.target.value })}
                  className="w-full border-0 border-b-2 border-gray-100 bg-gray-50/50 p-6 focus:ring-0 focus:border-premium-dark focus:bg-white transition-all text-premium-dark placeholder-gray-300"
                />
              </div>

              <div className="pt-10">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-premium-dark text-white py-8 px-10 font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-black transition-all shadow-xl hover:shadow-2xl flex items-center justify-center group disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    <>
                      Confirmar Solicitud
                      <svg className="w-5 h-5 ml-4 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};

export default QuoteSection;
