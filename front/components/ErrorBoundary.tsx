import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return this.props.fallback || <DimouzikaErrorFallback />;
    }

    return this.props.children;
  }
}

export function DimouzikaErrorFallback() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-turquoise/5 to-orange/5 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center p-8 bg-white rounded-2xl shadow-2xl">
        <div className="text-6xl mb-4">😕</div>
        <h2 className="text-2xl text-gray-900 mb-4">Une erreur s'est produite</h2>
        <p className="text-gray-600 mb-6">
          Désolé, quelque chose s'est mal passé. Veuillez rafraîchir la page.
        </p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-turquoise text-white px-6 py-3 rounded-xl hover:bg-turquoise/90 transition-all duration-300"
        >
          Rafraîchir la page
        </button>
      </div>
    </div>
  );
}