import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false, errorMessage: '' };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Render error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-28 text-center bg-[#FAFAFA]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0C] mb-3">
            Display Error
          </p>
          <h1 className="font-heading text-3xl font-bold text-[#0A0A0C]">
            Something went wrong loading this section
          </h1>
          <p className="mt-3 max-w-md text-sm text-[#52525B] leading-relaxed">
            {this.state.errorMessage}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#0A0A0C] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0A0A0C] transition-colors"
          >
            Reload Page
          </button>
        </section>
      );
    }

    return this.props.children;
  }
}
