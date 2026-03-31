
import React from 'react';
import { AppView } from '../types';

interface LegalPageProps {
  page: 'aviso-legal' | 'privacidad' | 'cookies';
  onNavigate: (view: AppView) => void;
}


const CONTENT: Record<string, { title: string; body: React.ReactNode }> = {
  'aviso-legal': {
    title: 'Aviso Legal',
    body: (
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold mb-3">1. Datos del titular</h2>
          <p>En cumplimiento de la Ley 34/2002 de Servicios de la Sociedad de la Información (LSSI-CE), se facilitan los siguientes datos de contacto del titular de este sitio web:</p>
          <ul className="mt-3 space-y-1 list-none">
            <li><strong>Titular:</strong> Juan Fernández</li>
            <li><strong>Actividad:</strong> Pintura y decoración</li>
            <li><strong>Localidad:</strong> Jaca, Huesca</li>
            <li><strong>Teléfono:</strong> <a href="tel:+34699974173" className="text-premium-accent hover:underline">699 974 173</a></li>
            <li><strong>Correo electrónico:</strong> <a href="mailto:pintorjaca00@gmail.com" className="text-premium-accent hover:underline">pintorjaca00@gmail.com</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">2. Objeto</h2>
          <p>Este sitio web tiene como finalidad presentar los servicios de pintura y decoración del titular y facilitar el contacto con posibles clientes. El acceso y uso del sitio implica la aceptación del presente aviso legal.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">3. Contenidos</h2>
          <p>Los textos, imágenes y demás contenidos del sitio son propiedad del titular o han sido incluidos con autorización. Queda prohibida su reproducción sin permiso expreso. Los presupuestos mostrados son estimaciones orientativas y no constituyen una oferta vinculante.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">4. Legislación aplicable</h2>
          <p>Este aviso legal se rige por la legislación española vigente.</p>
        </section>
      </div>
    ),
  },
  'privacidad': {
    title: 'Política de Privacidad',
    body: (
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold mb-3">1. Responsable</h2>
          <ul className="space-y-1 list-none">
            <li><strong>Titular:</strong> Juan Fernández</li>
            <li><strong>Correo:</strong> <a href="mailto:pintorjaca00@gmail.com" className="text-premium-accent hover:underline">pintorjaca00@gmail.com</a></li>
            <li><strong>Teléfono:</strong> <a href="tel:+34699974173" className="text-premium-accent hover:underline">699 974 173</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">2. Qué datos recogemos y para qué</h2>
          <p>A través del formulario de contacto recogemos nombre, email, teléfono y descripción del proyecto, con el único fin de responder a su solicitud de presupuesto. No utilizamos esos datos para ninguna otra finalidad ni los cedemos a terceros.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">3. Conservación</h2>
          <p>Los datos se conservan el tiempo necesario para gestionar su solicitud y, una vez resuelta, se eliminan salvo que usted solicite lo contrario.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">4. Sus derechos</h2>
          <p>Puede ejercer sus derechos de acceso, rectificación, supresión u oposición escribiendo a <a href="mailto:pintorjaca00@gmail.com" className="text-premium-accent hover:underline">pintorjaca00@gmail.com</a> con el asunto "Protección de datos". Si considera que sus derechos no han sido atendidos, puede reclamar ante la <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-premium-accent hover:underline">Agencia Española de Protección de Datos (aepd.es)</a>.</p>
        </section>
      </div>
    ),
  },
  'cookies': {
    title: 'Política de Cookies',
    body: (
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold mb-3">1. ¿Qué son las cookies?</h2>
          <p>Las cookies son pequeños archivos de texto que los sitios web almacenan en su dispositivo cuando los visita. Permiten que el sitio recuerde sus preferencias durante un período de tiempo.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">2. Cookies que usa este sitio</h2>
          <p>Este sitio web utiliza únicamente una cookie propia de carácter técnico:</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm border-collapse border border-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-200 px-3 py-2 text-left">Nombre</th>
                  <th className="border border-gray-200 px-3 py-2 text-left">Tipo</th>
                  <th className="border border-gray-200 px-3 py-2 text-left">Finalidad</th>
                  <th className="border border-gray-200 px-3 py-2 text-left">Duración</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-200 px-3 py-2 font-mono">cookie_consent</td>
                  <td className="border border-gray-200 px-3 py-2">Propia / Técnica</td>
                  <td className="border border-gray-200 px-3 py-2">Recuerda si ha aceptado el aviso de cookies para no mostrarlo de nuevo</td>
                  <td className="border border-gray-200 px-3 py-2">1 año</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3">No utilizamos cookies de análisis, publicidad ni de terceros.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">3. Cómo desactivar o eliminar las cookies</h2>
          <p>Puede configurar su navegador para rechazar o eliminar cookies. Tenga en cuenta que desactivar las cookies técnicas puede afectar al funcionamiento del sitio. Instrucciones por navegador:</p>
          <ul className="mt-2 ml-4 space-y-1 list-disc">
            <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-premium-accent hover:underline">Google Chrome</a></li>
            <li><a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer" className="text-premium-accent hover:underline">Mozilla Firefox</a></li>
            <li><a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-premium-accent hover:underline">Safari</a></li>
            <li><a href="https://support.microsoft.com/es-es/windows/eliminar-y-administrar-cookies-168dab11-0753-043d-7c16-ede5947fc64d" target="_blank" rel="noopener noreferrer" className="text-premium-accent hover:underline">Microsoft Edge</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">4. Actualizaciones</h2>
          <p>Esta política puede actualizarse cuando sea necesario. La fecha de última revisión es marzo de 2026. Si realizamos cambios significativos, lo comunicaremos en el propio sitio web.</p>
        </section>
      </div>
    ),
  },
};

const LegalPage: React.FC<LegalPageProps> = ({ page, onNavigate }) => {
  const content = CONTENT[page];

  return (
    <div className="min-h-screen bg-premium-light animate-fade-in">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Back button */}
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 text-sm text-premium-dark/50 hover:text-premium-dark transition-colors mb-10"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Volver al inicio
        </button>

        <h1 className="font-serif text-4xl font-bold text-premium-dark mb-2">{content.title}</h1>
        <p className="text-sm text-premium-dark/40 mb-12">Última actualización: marzo 2026</p>

        <div className="prose prose-sm max-w-none text-premium-dark/80 leading-relaxed">
          {content.body}
        </div>

        {/* Legal links at bottom */}
        <div className="mt-16 pt-8 border-t border-gray-200 flex flex-wrap gap-4 text-xs text-premium-dark/40">
          <button onClick={() => onNavigate('aviso-legal')} className="hover:text-premium-accent transition-colors">Aviso Legal</button>
          <span>·</span>
          <button onClick={() => onNavigate('privacidad')} className="hover:text-premium-accent transition-colors">Política de Privacidad</button>
          <span>·</span>
          <button onClick={() => onNavigate('cookies')} className="hover:text-premium-accent transition-colors">Política de Cookies</button>
        </div>
      </div>
    </div>
  );
};

export default LegalPage;
