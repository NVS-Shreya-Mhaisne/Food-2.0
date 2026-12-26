import React from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-6 sm:p-10 my-8">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-950/30 text-amber-600 flex items-center justify-center mb-4 border border-amber-200 dark:border-amber-800/40">
            <AlertTriangle size={32} />
          </div>

          <h2 className="font-serif text-2xl font-bold text-text-dark dark:text-[#f4f1ea] mb-2">
            Something Went Wrong
          </h2>

          <p className="text-xs sm:text-sm text-gray-500 dark:text-[#a09a8e] max-w-sm mb-6">
            We ran into an unexpected issue while loading this section. You can try refreshing or returning to the home page.
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={this.handleReload}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-[#e0531f] text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Try Again</span>
            </button>

            <a
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-[#3d2c27] dark:hover:bg-[#4d3832] text-gray-700 dark:text-gray-200 text-xs font-bold transition-all cursor-pointer"
            >
              <Home size={14} />
              <span>Back Home</span>
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
