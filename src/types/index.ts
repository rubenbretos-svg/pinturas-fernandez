
export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  category: 'interior' | 'exterior' | 'special';
}

export interface QuoteRequest {
  name: string;
  email: string;
  phone: string;
  interests: string[];
  details: string;
}

export enum SectionId {
  Home = 'home',
  Services = 'services',
  About = 'about',
  Quote = 'quote',
  AIAdvisor = 'ai-advisor',
  Contact = 'contact'
}

export type AppView = 'landing' | 'quote' | 'ai-advisor' | 'aviso-legal' | 'privacidad' | 'cookies';
