
import { Service } from '../types';

// Se asume que las imágenes se colocarán en la carpeta 'assets/'
export const SERVICES_DATA: Service[] = [
  {
    id: '1',
    title: 'Pintura Interior',
    description: 'Transformamos tus espacios con acabados impecables, aplicando técnicas profesionales que renuevan el ambiente y protegen tus paredes.',
    image: '/pintura.jpg',
    category: 'interior'
  },
  {
    id: '2',
    title: 'Quitar Gotelé',
    description: 'Alisado de paredes profesional. Transformamos texturas antiguas en superficies lisas y modernas, listas para cualquier acabado.',
    image: '/assets/gotele.jpg',
    category: 'special'
  },
  {
    id: '3',
    title: 'Microcemento',
    description: 'Revestimiento continuo decorativo para suelos y paredes. Acabado moderno, resistente y sin juntas.',
    image: '/assets/microcemento.jpg',
    category: 'interior'
  },
  {
    id: '4',
    title: 'Pintura de Fachadas',
    description: 'Protección y estética de alto rendimiento para fachadas, utilizando materiales resistentes a la intemperie y acabados duraderos.',
    image: '/assets/fachadas.jpg',
    category: 'exterior'
  }
];

export const VALUES = [
  {
    title: 'Garantía de Calidad',
    description: 'Pinturas y materiales de primera calidad. Acabados duraderos que se notan desde el primer día.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7.835 4.697a3.42 3.42 0 001.946-1.946 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946 1.946 3.42 3.42 0 012.606 2.607 3.42 3.42 0 001.946 1.947 3.42 3.42 0 010 4.437 3.42 3.42 0 00-1.946 1.947 3.42 3.42 0 01-2.606 2.606 3.42 3.42 0 00-1.947 1.946 3.42 3.42 0 01-4.437 0 3.42 3.42 0 00-1.947-1.946 3.42 3.42 0 01-2.606-2.606 3.42 3.42 0 00-1.946-1.947 3.42 3.42 0 010-4.437 3.42 3.42 0 001.946-1.947 3.42 3.42 0 012.606-2.607z" />
      </svg>
    )
  },
  {
    title: 'Puntualidad',
    description: 'Terminamos en el plazo acordado. Sin retrasos ni sorpresas de última hora.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: 'Limpieza Total',
    description: 'Cubrimos muebles y suelos antes de empezar. Al terminar, recogemos todo y no queda rastro.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    )
  }
];
