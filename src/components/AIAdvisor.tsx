import React, { useState } from 'react';

interface AIAdvisorProps {
  onBack: () => void;
  onQuote: () => void;
}

// ─── Tipos ────────────────────────────────────────────────────────────────────

type ServiceKey = 'interior' | 'gotele' | 'microcemento' | 'exterior' | 'lacados';
type AreaKey = 'small' | 'medium' | 'large' | 'xlarge';
type ConditionKey = 'good' | 'fair' | 'poor';
type Step = 1 | 2 | 3 | 'result';

// ─── Datos de servicios ────────────────────────────────────────────────────────

const SERVICES: { key: ServiceKey; label: string; icon: React.ReactNode; desc: string }[] = [
  {
    key: 'interior',
    label: 'Pintura Interior',
    desc: 'Habitaciones, salones, pasillos...',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    )
  },
  {
    key: 'gotele',
    label: 'Quitar Gotelé',
    desc: 'Alisado de paredes con textura',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    )
  },
  {
    key: 'microcemento',
    label: 'Microcemento',
    desc: 'Suelos y paredes con acabado moderno',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    )
  },
  {
    key: 'exterior',
    label: 'Pintura Exterior',
    desc: 'Fachadas y exteriores',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    )
  },
  {
    key: 'lacados',
    label: 'Lacados',
    desc: 'Puertas, armarios y muebles',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    )
  }
];

const AREAS: { key: AreaKey; label: string; sub: string }[] = [
  { key: 'small',  label: 'Menos de 20 m²', sub: 'Baño, cocina, habitación pequeña' },
  { key: 'medium', label: '20 – 50 m²',     sub: 'Habitación grande, salón pequeño' },
  { key: 'large',  label: '50 – 100 m²',    sub: 'Piso o planta completa' },
  { key: 'xlarge', label: 'Más de 100 m²',  sub: 'Vivienda grande o edificio' }
];

const CONDITIONS: { key: ConditionKey; label: string; sub: string }[] = [
  { key: 'good', label: 'Buen estado',          sub: 'Paredes limpias, sin desperfectos visibles' },
  { key: 'fair', label: 'Algunos desperfectos', sub: 'Grietas pequeñas, humedad leve o manchas' },
  { key: 'poor', label: 'Mal estado',           sub: 'Grietas importantes, reparaciones necesarias' }
];

// ─── Lógica de estimación ──────────────────────────────────────────────────────

// Precios base €/m² (estimación de mercado — actualizar con precios reales)
const BASE_PRICES: Record<ServiceKey, [number, number]> = {
  interior:     [8,  12],
  gotele:       [18, 28],
  microcemento: [45, 75],
  exterior:     [12, 18],
  lacados:      [25, 45]
};

const AREA_M2: Record<AreaKey, number> = {
  small:  15,
  medium: 35,
  large:  75,
  xlarge: 150
};

const CONDITION_MULTIPLIER: Record<ConditionKey, number> = {
  good: 1.0,
  fair: 1.2,
  poor: 1.4
};

const PROCESS_STEPS: Record<ServiceKey, string[]> = {
  interior: [
    'Protección total de suelos y mobiliario con plásticos y lonas',
    'Lijado y preparación de superficies',
    'Masillado de imperfecciones y aplicación de imprimación',
    'Primera mano de pintura de alta calidad',
    'Segunda mano para acabado uniforme y duradero',
    'Limpieza completa y retirada de protecciones'
  ],
  gotele: [
    'Protección total de suelos, muebles y carpintería',
    'Humectación y eliminación mecánica del gotelé',
    'Alisado completo de paredes con pasta de agarre',
    'Lijado fino y nivelación de superficies',
    'Imprimación de fijación para garantizar adherencia',
    'Aplicación de dos manos de pintura de acabado',
    'Limpieza y acabados finales'
  ],
  microcemento: [
    'Evaluación técnica del soporte y preparación',
    'Aplicación de imprimación adherente especializada',
    'Primera capa de microcemento base',
    'Segunda capa de microcemento de acabado fino',
    'Aplicación de sellador de protección anti-manchas',
    'Pulido y acabado final con aspecto continuo'
  ],
  exterior: [
    'Montaje de andamiaje y protección de elementos',
    'Limpieza a presión de la fachada',
    'Reparación de fisuras y desperfectos',
    'Imprimación antihumedad y antialgas',
    'Aplicación de pintura exterior resistente a la intemperie',
    'Acabados, retirada de andamios y limpieza final'
  ],
  lacados: [
    'Desmontaje de puertas o elementos a tratar',
    'Lijado completo para eliminar acabados anteriores',
    'Aplicación de imprimación tapaporos',
    'Lacado a pistola con primera mano de acabado',
    'Lijado intermedio fino y segunda mano de laca',
    'Montaje, ajuste y entrega con acabado perfecto'
  ]
};

const SERVICE_LABELS: Record<ServiceKey, string> = {
  interior:     'Pintura Interior',
  gotele:       'Quitar Gotelé',
  microcemento: 'Microcemento',
  exterior:     'Pintura Exterior',
  lacados:      'Lacados'
};

function calcEstimate(service: ServiceKey, area: AreaKey, condition: ConditionKey) {
  const [min, max] = BASE_PRICES[service];
  const m2 = AREA_M2[area];
  const mult = CONDITION_MULTIPLIER[condition];
  return {
    low:  Math.round(min * m2 * mult),
    high: Math.round(max * m2 * mult)
  };
}

// ─── Componente ───────────────────────────────────────────────────────────────

const AIAdvisor: React.FC<AIAdvisorProps> = ({ onBack, onQuote }) => {
  const [step, setStep]           = useState<Step>(1);
  const [service, setService]     = useState<ServiceKey | null>(null);
  const [area, setArea]           = useState<AreaKey | null>(null);
  const [condition, setCondition] = useState<ConditionKey | null>(null);

  const estimate = service && area && condition ? calcEstimate(service, area, condition) : null;
  const steps    = service ? PROCESS_STEPS[service] : [];

  const reset = () => {
    setStep(1);
    setService(null);
    setArea(null);
    setCondition(null);
  };

  return (
    <section className="min-h-screen pt-12 pb-32 bg-premium-light relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Back button */}
        <button
          onClick={onBack}
          className="group mb-12 flex items-center text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 hover:text-premium-dark transition-colors"
        >
          <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
          Volver al inicio
        </button>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 mb-6 bg-premium-accent/10 border border-premium-accent/20 rounded-full">
            <span className="text-premium-accent text-[10px] font-bold tracking-[0.3em] uppercase">
              Presupuesto orientativo gratuito
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-premium-dark mb-6">
            ¿Cuánto costaría tu proyecto?
          </h2>
          <p className="max-w-2xl mx-auto text-gray-500 text-lg font-light leading-relaxed">
            Responde tres preguntas y te mostramos el proceso de trabajo y un precio estimado de lo que costaría realizarlo con Pinturas Fernández.
          </p>
        </div>

        {/* Progress bar */}
        {step !== 'result' && (
          <div className="flex items-center gap-2 mb-12">
            {[1, 2, 3].map(n => (
              <React.Fragment key={n}>
                <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all ${
                  step === n ? 'bg-premium-dark text-white' :
                  (typeof step === 'number' && step > n) ? 'bg-premium-accent text-white' :
                  'bg-gray-100 text-gray-400'
                }`}>{n}</div>
                {n < 3 && <div className={`flex-1 h-px transition-all ${(typeof step === 'number' && step > n) ? 'bg-premium-accent' : 'bg-gray-100'}`} />}
              </React.Fragment>
            ))}
          </div>
        )}

        <div className="bg-white p-8 md:p-16 shadow-2xl border border-gray-50 rounded-sm">

          {/* ── PASO 1: Servicio ── */}
          {step === 1 && (
            <div className="space-y-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Paso 1 de 3</p>
                <h3 className="font-serif text-2xl font-bold text-premium-dark">¿Qué trabajo necesitas?</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {SERVICES.map(s => (
                  <button
                    key={s.key}
                    onClick={() => { setService(s.key); setStep(2); }}
                    className="group flex flex-col items-start p-6 border-2 border-gray-100 hover:border-premium-dark transition-all text-left rounded-sm"
                  >
                    <div className="text-premium-accent mb-4 group-hover:scale-110 transition-transform">{s.icon}</div>
                    <p className="font-bold text-premium-dark mb-1">{s.label}</p>
                    <p className="text-xs text-gray-400">{s.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── PASO 2: Superficie ── */}
          {step === 2 && (
            <div className="space-y-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Paso 2 de 3</p>
                <h3 className="font-serif text-2xl font-bold text-premium-dark">¿Cuántos metros cuadrados aproximadamente?</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {AREAS.map(a => (
                  <button
                    key={a.key}
                    onClick={() => { setArea(a.key); setStep(3); }}
                    className="flex flex-col items-start p-6 border-2 border-gray-100 hover:border-premium-dark transition-all text-left rounded-sm"
                  >
                    <p className="font-bold text-premium-dark mb-1">{a.label}</p>
                    <p className="text-xs text-gray-400">{a.sub}</p>
                  </button>
                ))}
              </div>
              <button onClick={() => setStep(1)} className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-premium-dark transition-colors flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" /></svg>
                Atrás
              </button>
            </div>
          )}

          {/* ── PASO 3: Estado ── */}
          {step === 3 && (
            <div className="space-y-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Paso 3 de 3</p>
                <h3 className="font-serif text-2xl font-bold text-premium-dark">¿En qué estado están las paredes o superficies?</h3>
              </div>
              <div className="space-y-4">
                {CONDITIONS.map(c => (
                  <button
                    key={c.key}
                    onClick={() => { setCondition(c.key); setStep('result'); }}
                    className="w-full flex flex-col items-start p-6 border-2 border-gray-100 hover:border-premium-dark transition-all text-left rounded-sm"
                  >
                    <p className="font-bold text-premium-dark mb-1">{c.label}</p>
                    <p className="text-xs text-gray-400">{c.sub}</p>
                  </button>
                ))}
              </div>
              <button onClick={() => setStep(2)} className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-premium-dark transition-colors flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" /></svg>
                Atrás
              </button>
            </div>
          )}

          {/* ── RESULTADO ── */}
          {step === 'result' && estimate && service && (
            <div className="space-y-12">

              {/* Cabecera resultado */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-gray-100">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-premium-accent mb-2">Tu presupuesto orientativo</p>
                  <h3 className="font-serif text-3xl font-bold text-premium-dark">{SERVICE_LABELS[service]}</h3>
                </div>
                <div className="bg-premium-dark text-white px-8 py-5 rounded-sm text-center">
                  <p className="text-[9px] uppercase tracking-widest text-white/50 mb-1">Precio estimado</p>
                  <p className="font-serif text-3xl font-bold">{estimate.low} – {estimate.high} €</p>
                  <p className="text-[9px] text-white/40 mt-1">IVA no incluido · precio orientativo</p>
                </div>
              </div>

              {/* Proceso de trabajo */}
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-8 flex items-center">
                  <span className="w-6 h-px bg-premium-accent mr-3"></span>
                  Así trabajamos en Pinturas Fernández
                </h4>
                <ol className="space-y-5">
                  {steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-5">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-premium-accent/10 text-premium-accent font-bold text-xs flex items-center justify-center">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <p className="text-premium-dark font-light leading-relaxed pt-1">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Nota disclaimer */}
              <div className="bg-gray-50 border border-gray-100 p-6 rounded-sm">
                <p className="text-xs text-gray-500 leading-relaxed">
                  <span className="font-bold text-premium-dark">Nota:</span> Este presupuesto es orientativo basado en precios medios de mercado. El precio exacto depende de las condiciones concretas de tu proyecto. Solicita una visita gratuita y te daremos un presupuesto sin compromiso.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={onQuote}
                  className="flex-1 bg-premium-dark text-white py-5 px-8 font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-black transition-all shadow-xl hover:shadow-2xl flex items-center justify-center group"
                >
                  Solicitar presupuesto exacto
                  <svg className="w-4 h-4 ml-3 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
                <button
                  onClick={reset}
                  className="flex-1 border-2 border-gray-200 text-gray-500 py-5 px-8 font-bold uppercase tracking-[0.3em] text-[10px] hover:border-premium-dark hover:text-premium-dark transition-all"
                >
                  Calcular otro proyecto
                </button>
              </div>

            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AIAdvisor;
