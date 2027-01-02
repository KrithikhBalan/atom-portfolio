import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Page render error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-28 text-center bg-alabaster-100">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6310] mb-3">
            Navigation Error
          </p>
          <h1 className="font-heading text-3xl font-bold text-ink-900">
            Something went wrong loading this page
          </h1>
          <p className="mt-3 max-w-md text-sm text-ink-600 leading-relaxed">
            {this.state.errorMessage}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              onClick={this.handleReset}
              className="inline-flex items-center justify-center rounded-full bg-obsidian-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#8C6310] transition-colors"
            >
              Back to Home
            </Link>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center rounded-full border border-alabaster-300 bg-white px-6 py-2.5 text-sm font-semibold text-ink-900 hover:border-[#B5841F] transition-colors"
            >
              Reload Page
            </button>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
