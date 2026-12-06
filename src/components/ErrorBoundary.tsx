import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('PLAYPEN boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F6F9FE] text-[#0B2142] flex items-center justify-center p-6">
          <div className="max-w-lg w-full rounded-3xl bg-white border border-[#0B2142]/12 p-8 text-center space-y-4 shadow-sm">
            <p className="text-xs uppercase tracking-[0.18em] text-[#5B7394]">
              PLAYPEN · Client Notice
            </p>
            <h1 className="font-serif text-3xl font-extrabold text-[#0B2142]">
              We encountered a momentary interruption
            </h1>
            <p className="text-sm text-[#314866] leading-relaxed">
              Your session is safe. Please reload to return to PLAYPEN.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-full bg-[#0B2142] text-white text-xs font-semibold hover:bg-[#2B9DF4] transition-colors cursor-pointer"
            >
              Reload Storefront
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
