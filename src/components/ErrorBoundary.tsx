import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Carzilla Application Error:', error, errorInfo);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#101010] text-[#F8F5EC] flex items-center justify-center p-6">
          <div className="max-w-md w-full border border-[#2A2A2A] bg-[#1C1C1C] p-8 text-center">
            <p className="text-xs tracking-[0.22em] uppercase text-[#F4D82E] mb-3">
              CARZILLA DETAILING STUDIO
            </p>
            <h1 className="font-serif text-3xl text-[#F8F5EC] mb-4">
              Unable to Load Section
            </h1>
            <p className="text-sm text-[#A5A5A5] mb-6 leading-relaxed">
              We encountered a temporary display issue. Refresh the page to restore the studio experience.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-[#E53935] text-[#F8F5EC] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#c62828] transition-colors cursor-pointer"
            >
              Reload Studio
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
