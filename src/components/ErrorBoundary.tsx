import React, { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-premium-light px-4">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold text-premium-dark mb-4">
              Algo ha ido mal
            </h2>
            <p className="text-gray-500 mb-8">
              Por favor, recarga la página o contáctenos en{' '}
              <a href="tel:699974173" className="text-premium-accent hover:underline">
                699 974 173
              </a>
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-premium-dark text-white px-8 py-4 font-bold uppercase tracking-widest text-xs hover:bg-black transition-all"
            >
              Recargar página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
